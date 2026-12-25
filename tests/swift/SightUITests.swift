import Foundation
import Testing
@testable import SightUI

private func detection(_ id: String?, _ label: String = "face", x: Double = 0.1) -> Detection {
    Detection(id: id, label: label, confidence: 0.9, box: NormalizedBox(x, 0.1, 0.2, 0.2))
}

@Test func decodesTheSharedJSONContract() throws {
    let json = Data("""
    [{"id":"e1","cameraId":"gate","type":"intrusion","severity":"critical","status":"new",
      "startedAt":"2026-12-24T10:00:00.250Z","endedAt":"2026-12-24T10:00:05Z",
      "detections":[{"id":"1","label":"car","confidence":0.94,"box":[0.1,0.2,0.3,0.4],"attributes":{"speed":42}}]}]
    """.utf8)
    let events = try JSONDecoder.sightUI.decode([CameraEvent].self, from: json)
    #expect(events[0].detections[0].box == NormalizedBox(0.1, 0.2, 0.3, 0.4))
    #expect(abs(events[0].endedAt!.timeIntervalSince(events[0].startedAt) - 4.75) < 0.001)
}

@Test func fitsMediaLikeTheWebVersion() {
    let media = CGSize(width: 1280, height: 720)
    let view = CGSize(width: 400, height: 400)
    #expect(fitRect(media: media, view: view, fit: .contain) == CGRect(x: 0, y: 87.5, width: 400, height: 225))
    #expect(fitRect(media: media, view: view, fit: .cover)!.minX < 0)
    #expect(fitRect(media: .zero, view: view, fit: .fill) == nil)
}

@Test func matchesTheLatestFrameThatIsNotStale() {
    let frames = [0, 0.1, 0.2].map { DetectionFrame(time: $0, detections: []) }
    #expect(frames.frame(at: 0.15)?.time == 0.1)
    #expect(frames.frame(at: 0.2)?.time == 0.2)
    #expect(frames.frame(at: -1) == nil)
    #expect(frames.frame(at: 5) == nil)
}

@Test func maskHoldsAFaceTheDetectorLost() {
    let start = ContinuousClock.now
    func step(_ tracker: MaskTracker, _ found: [Detection], after ms: Int) -> MaskTracker {
        tracker.updated(with: found, now: start + .milliseconds(ms), hold: .seconds(1))
    }
    let lost = step(step(MaskTracker(), [detection("a")], after: 0), [], after: 100)
    #expect(lost.boxes.count == 1)
    // The same face returning replaces the held block instead of doubling it.
    #expect(step(lost, [detection("a", x: 0.3)], after: 200).boxes == [NormalizedBox(0.3, 0.1, 0.2, 0.2)])
    // Other faces flickering must not extend an older hold.
    let busy = step(step(lost, [detection("b")], after: 900), [], after: 1000)
    #expect(busy.boxes.count == 2)
    #expect(step(busy, [], after: 1100).boxes.count == 1)
    #expect(step(busy, [], after: 2000).boxes.isEmpty)
}

@Test func maskWithoutTrackerIdsMatchesByOverlap() {
    let now = ContinuousClock.now
    let tracker = MaskTracker().updated(with: [detection(nil)], now: now, hold: .seconds(1))
    #expect(tracker.updated(with: [detection(nil, x: 0.15)], now: now, hold: .seconds(1)).boxes.count == 1)
    #expect(tracker.updated(with: [detection(nil, x: 0.7)], now: now, hold: .seconds(1)).boxes.count == 2)
}

@Test func feedDoesNotMoveWhileReading() {
    func event(_ id: String, _ time: Double, _ status: CameraEvent.Status = .new) -> CameraEvent {
        CameraEvent(id: id, cameraId: "c", type: "t", severity: .info, status: status,
                    startedAt: Date(timeIntervalSince1970: time))
    }
    let feed = EventFeed(
        sorted: [event("new", 3), event("b", 2, .confirmed)],
        frozen: [event("b", 2), event("removed", 1)]
    )
    #expect(feed.rows.map(\.id) == ["b"])
    #expect(feed.rows[0].status == .confirmed)
    #expect(feed.pending == 1)
}

@Test func mostUrgentCueWinsAndDismissedOnesStayAway() {
    let cues = [Cue(id: "1", text: "Turn left", level: .info), Cue(id: "2", text: "Brake", level: .urgent)]
    #expect(Cue.active(in: cues, dismissed: [])?.id == "2")
    #expect(Cue.active(in: cues, dismissed: ["2"])?.id == "1")
}

@Test func adaptersNormalizeAndRejectMixedUnits() throws {
    let yolo = Data(#"[{"name":"car","class":2,"confidence":0.9,"box":{"x1":192,"y1":108,"x2":960,"y2":540},"track_id":7}]"#.utf8)
    let cars = try [Detection](ultralytics: yolo, space: .pixels(width: 1920, height: 1080))
    #expect(cars[0].id == "7")
    #expect(cars[0].box == NormalizedBox(0.1, 0.1, 0.4, 0.4))
    #expect(throws: DetectionFormatError.self) { try [Detection](ultralytics: yolo, space: .normalized) }

    let rows = Data(#"[{"x_min":0,"y_min":0,"x_max":50,"y_max":50,"class_id":0,"confidence":0.5,"tracker_id":3,"frame_index":10}]"#.utf8)
    let frames = try [DetectionFrame](supervision: rows, width: 100, height: 100, fps: 10, classNames: [0: "person"])
    #expect(frames[0].time == 1)
    #expect(frames[0].detections[0].id == "3")
}

@MainActor @Test func timestampsAndSymbols() {
    #expect(VisionAnswer.timestamp(65) == "1:05")
    #expect(VisionAnswer.timestamp(3725) == "1:02:05")
    #expect(DetectionOverlay.symbol(for: "parked car") == "car.fill")
    #expect(DetectionOverlay.symbol(for: "carton") == "shippingbox.fill")
}

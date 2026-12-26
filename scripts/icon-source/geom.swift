import Foundation
import CoreGraphics

// Reads {"id": expr} from stdin and writes {"id": [[cmd, numbers...]]}.
let S: CGFloat = 100
func n(_ v: Any) -> CGFloat { CGFloat((v as! NSNumber).doubleValue) * S }

func path(_ segs: [[Any]]) -> CGPath {
  let p = CGMutablePath()
  for s in segs {
    switch s[0] as! String {
    case "M": p.move(to: CGPoint(x: n(s[1]), y: n(s[2])))
    case "L": p.addLine(to: CGPoint(x: n(s[1]), y: n(s[2])))
    case "C": p.addCurve(to: CGPoint(x: n(s[5]), y: n(s[6])), control1: CGPoint(x: n(s[1]), y: n(s[2])), control2: CGPoint(x: n(s[3]), y: n(s[4])))
    case "Z": p.closeSubpath()
    default: fatalError("bad segment")
    }
  }
  return p
}
func subpaths(_ p: CGPath) -> [CGPath] {
  var out: [CGMutablePath] = []
  p.applyWithBlock { e in
    let t = e.pointee
    if t.type == .moveToPoint { out.append(CGMutablePath()) }
    guard let c = out.last else { return }
    switch t.type {
    case .moveToPoint: c.move(to: t.points[0])
    case .addLineToPoint: c.addLine(to: t.points[0])
    case .addQuadCurveToPoint: c.addQuadCurve(to: t.points[1], control: t.points[0])
    case .addCurveToPoint: c.addCurve(to: t.points[2], control1: t.points[0], control2: t.points[1])
    case .closeSubpath: c.closeSubpath()
    @unknown default: break
    }
  }
  return out
}
func unionAll(_ ps: [CGPath]) -> CGPath {
  var acc: CGPath = CGMutablePath()
  for p in ps where !p.isEmpty { acc = acc.isEmpty ? p.normalized(using: .winding) : acc.union(p, using: .winding) }
  return acc
}
func eval(_ e: [String: Any]) -> CGPath {
  switch e["op"] as! String {
  case "fill":
    return path(e["d"] as! [[Any]]).normalized(using: (e["rule"] as? String) == "evenodd" ? .evenOdd : .winding)
  case "stroke":
    let w = n(e["w"]!)
    let cap: CGLineCap = (e["cap"] as? String) == "butt" ? .butt : .round
    let join: CGLineJoin = (e["join"] as? String) == "miter" ? .miter : .round
    return unionAll(subpaths(path(e["d"] as! [[Any]])).map { $0.copy(strokingWithWidth: w, lineCap: cap, lineJoin: join, miterLimit: 10).normalized(using: .winding) })
  case "union": return unionAll((e["a"] as! [[String: Any]]).map(eval))
  case "sub":
    let a = eval(e["a"] as! [String: Any]), b = eval(e["b"] as! [String: Any])
    return b.isEmpty ? a : a.subtracting(b, using: .winding)
  case "isect": return eval(e["a"] as! [String: Any]).intersection(eval(e["b"] as! [String: Any]), using: .winding)
  default: fatalError("bad op")
  }
}
func dump(_ p: CGPath) -> [[Any]] {
  var out: [[Any]] = []
  func q(_ v: CGPoint) -> [Any] { [Double(v.x / S), Double(v.y / S)] }
  var cur = CGPoint.zero
  p.applyWithBlock { e in
    let t = e.pointee
    switch t.type {
    case .moveToPoint: out.append(["M"] + q(t.points[0])); cur = t.points[0]
    case .addLineToPoint: out.append(["L"] + q(t.points[0])); cur = t.points[0]
    case .addQuadCurveToPoint:
      let c = t.points[0], z = t.points[1]
      let c1 = CGPoint(x: cur.x + 2 / 3 * (c.x - cur.x), y: cur.y + 2 / 3 * (c.y - cur.y))
      let c2 = CGPoint(x: z.x + 2 / 3 * (c.x - z.x), y: z.y + 2 / 3 * (c.y - z.y))
      out.append(["C"] + q(c1) + q(c2) + q(z)); cur = z
    case .addCurveToPoint: out.append(["C"] + q(t.points[0]) + q(t.points[1]) + q(t.points[2])); cur = t.points[2]
    case .closeSubpath: out.append(["Z"])
    @unknown default: break
    }
  }
  return out
}
let input = FileHandle.standardInput.readDataToEndOfFile()
let jobs = try! JSONSerialization.jsonObject(with: input) as! [String: [String: Any]]
var result: [String: Any] = [:]
for (id, e) in jobs { result[id] = dump(eval(e)) }
FileHandle.standardOutput.write(try! JSONSerialization.data(withJSONObject: result, options: [.sortedKeys]))

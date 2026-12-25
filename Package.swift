// swift-tools-version: 6.1
import PackageDescription

let package = Package(
    name: "SightUI",
    platforms: [.iOS(.v17), .macOS(.v14)],
    products: [.library(name: "SightUI", targets: ["SightUI"])],
    targets: [
        .target(name: "SightUI", path: "registry/sightui/swiftui"),
        .testTarget(name: "SightUITests", dependencies: ["SightUI"], path: "tests/swift"),
    ]
)

// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "WriterAscension",
    platforms: [
        .macOS(.v13)
    ],
    products: [
        .executable(name: "WriterAscension", targets: ["WriterAscension"])
    ],
    targets: [
        .executableTarget(
            name: "WriterAscension",
            path: "Sources/WriterAscension"
        )
    ]
)

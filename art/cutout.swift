// Removes the background from stills, on a Mac. Writes PNGs to ./cut/, then convert them to webp for public/cutouts/.
// Run: mkdir -p cut && swiftc -O art/cutout.swift -o cut/cutout && cut/cutout still.png
import Vision
import CoreImage
import AppKit
let ctx = CIContext()
for p in CommandLine.arguments.dropFirst() {
  let u = URL(fileURLWithPath: p), name = u.deletingPathExtension().lastPathComponent
  guard let img = CIImage(contentsOf: u) else { print("bad", p); continue }
  let h = VNImageRequestHandler(ciImage: img), r = VNGenerateForegroundInstanceMaskRequest(), q = VNGeneratePersonSegmentationRequest()
  q.qualityLevel = .accurate
  do {
    try h.perform([r, q])
    if let o = r.results?.first {
      let b = try o.generateMaskedImage(ofInstances: o.allInstances, from: h, croppedToInstancesExtent: false)
      try ctx.writePNGRepresentation(of: CIImage(cvPixelBuffer: b), to: URL(fileURLWithPath: "cut/\(name).png"), format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
      print(name, o.allInstances.count)
    } else { print(name, "none") }
  } catch { print(name, error) }
}

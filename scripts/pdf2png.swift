// Render page 1 of a window-sticker PDF onto white, as a PNG, and print the
// page's text so the caller can check it is a real sticker.
//   swift scripts/pdf2png.swift in.pdf out.png [width]
import Foundation
import PDFKit
import AppKit

let args = CommandLine.arguments
guard args.count >= 3, let doc = PDFDocument(url: URL(fileURLWithPath: args[1])),
      let page = doc.page(at: 0) else {
  FileHandle.standardError.write("cannot open PDF\n".data(using: .utf8)!); exit(2)
}
let width = args.count > 3 ? Double(args[3]) ?? 1600 : 1600
let box = page.bounds(for: .mediaBox)
let scale = width / box.width
let size = NSSize(width: box.width * scale, height: box.height * scale)
guard let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(size.width), pixelsHigh: Int(size.height),
  bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
  bytesPerRow: 0, bitsPerPixel: 0), let ctx = NSGraphicsContext(bitmapImageRep: rep) else { exit(3) }
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = ctx
let cg = ctx.cgContext
cg.setFillColor(NSColor.white.cgColor)
cg.fill(CGRect(origin: .zero, size: size))
cg.scaleBy(x: scale, y: scale)
page.draw(with: .mediaBox, to: cg)
NSGraphicsContext.restoreGraphicsState()
guard let png = rep.representation(using: .png, properties: [:]) else { exit(4) }
try png.write(to: URL(fileURLWithPath: args[2]))
print(page.string ?? "")

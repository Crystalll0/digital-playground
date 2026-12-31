import AppKit
import PDFKit
for name in ["en","zh"] {
 let pdf=PDFDocument(url:URL(fileURLWithPath:(name=="zh" ? "resume-zh" : "resume")+".pdf"))!
 precondition(pdf.pageCount == 2,"Update the page count in studio.js when changing the résumé length.")
 for k in 0..<pdf.pageCount{
 let img=pdf.page(at:k)!.thumbnail(of:NSSize(width:1786,height:2530),for:.mediaBox)
 let bitmap=NSBitmapImageRep(data:img.tiffRepresentation!)!
 print(name,k,bitmap.pixelsWide)
 try! bitmap.representation(using:.png,properties:[:])!.write(to:URL(fileURLWithPath:"cv/"+name+String(k)+".preview.png"))
 }
}

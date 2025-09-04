"use client";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function PdfButton() {
  const exportPDF = async () => {
    const el = document.getElementById("dashboard-root");
    if (!el) return;
    const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: "#ffffff" });
    const imgData = canvas.toDataURL("image/jpeg", 0.95);
    const pdf = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const ratio = Math.min(pageWidth / canvas.width, pageHeight / canvas.height);
    const w = canvas.width * ratio;
    const h = canvas.height * ratio;
    const x = (pageWidth - w) / 2;
    const y = (pageHeight - h) / 2;
    pdf.addImage(imgData, "JPEG", x, y, w, h);
    pdf.save("financial-dashboard.pdf");
  };

  return <button className="btn" onClick={exportPDF}>Download PDF</button>;
}

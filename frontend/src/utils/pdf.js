import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function exportTablePdf(title, columns, rows, fileName) {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text(title, 14, 18);
  autoTable(doc, {
    startY: 26,
    head: [columns],
    body: rows,
    styles: { fontSize: 9 }
  });
  doc.save(fileName);
}

export function exportReceipt(fee) {
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text("Fee Receipt", 20, 20);
  doc.setFontSize(11);
  [
    ["Receipt No", fee.receiptNumber],
    ["Student", fee.studentName],
    ["Roll Number", fee.rollNumber],
    ["Amount", String(fee.amount)],
    ["Paid", String(fee.paidAmount)],
    ["Status", fee.status],
    ["Method", fee.method || "-"],
    ["Date", fee.paymentDate]
  ].forEach(([label, value], index) => {
    doc.text(`${label}: ${value}`, 20, 38 + index * 9);
  });
  doc.save(`${fee.receiptNumber || "fee-receipt"}.pdf`);
}

import jsPDF from "jspdf";
import "jspdf-autotable";

// Extend jsPDF type to include autoTable
declare module "jspdf" {
  interface jsPDF {
    autoTable: (options: {
      startY: number;
      head: string[][];
      body: string[][];
      styles: { fontSize: number; cellPadding: number; overflow: string };
      headStyles: { fillColor: number[] };
    }) => void;
    lastAutoTable: { finalY: number };
  }
}

export function simpleHash(str: string) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h) + str.charCodeAt(i);
  return ("00000000" + (h >>> 0).toString(16)).slice(-8);
}

export function createReport({ title, records, includeWorm }: { 
  title: string; 
  records: Array<{
    sender?: string;
    receiver?: string;
    app?: string;
    timestamp?: string;
    text?: string;
  }>; 
  includeWorm: boolean; 
}) {
  const doc = new jsPDF({ orientation: "p", unit: "pt", format: "a4" });
  const now = new Date().toLocaleString();
  doc.setFont("helvetica", "bold"); 
  doc.setFontSize(16);
  doc.text(title, 40, 50);
  doc.setFont("helvetica", "normal"); 
  doc.setFontSize(10);
  doc.text(`Generated: ${now}`, 40, 70);

  const rows = records.map(r => [
    r.sender || "", 
    r.receiver || "", 
    r.app || "", 
    r.timestamp || "", 
    r.text || ""
  ]);
  doc.autoTable({
    startY: 90,
    head: [["Sender", "Receiver", "App", "Timestamp", "Message"]],
    body: rows,
    styles: { fontSize: 8, cellPadding: 4, overflow: "linebreak" },
    headStyles: { fillColor: [28, 37, 65] }
  });
  if (includeWorm) {
    const seal = simpleHash(JSON.stringify(records) + now);
    const y = doc.lastAutoTable.finalY + 40;
    doc.setFont("helvetica", "italic"); 
    doc.setFontSize(9);
    doc.text(`🔐 WORM-Seal ID: WORM-${seal.toUpperCase()}`, 40, y);
    return { pdf: doc, seal };
  }
  return { pdf: doc, seal: null };
}

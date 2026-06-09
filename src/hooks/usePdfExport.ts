import { useState, useCallback } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export function usePdfExport(filename: string) {
  const [exporting, setExporting] = useState(false);

  const exportPdf = useCallback(async (elementId: string) => {
    const el = document.getElementById(elementId);
    if (!el) return;

    setExporting(true);
    try {
      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#f8fafc',
        logging: false,
      });

      const imgW = 210; // A4 width mm
      const imgH = (canvas.height * imgW) / canvas.width;
      const pdf = new jsPDF({
        orientation: imgH > 297 ? 'portrait' : 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      // If content taller than A4, split into pages
      const pageH = 297;
      const totalPages = Math.ceil(imgH / pageH);

      for (let i = 0; i < totalPages; i++) {
        if (i > 0) pdf.addPage();
        const srcY = (i * pageH * canvas.width) / imgW;
        const srcH = Math.min(
          (pageH * canvas.width) / imgW,
          canvas.height - srcY
        );
        const sliceCanvas = document.createElement('canvas');
        sliceCanvas.width = canvas.width;
        sliceCanvas.height = srcH;
        const ctx = sliceCanvas.getContext('2d')!;
        ctx.drawImage(canvas, 0, -srcY);
        const sliceData = sliceCanvas.toDataURL('image/png');
        const sliceH = (srcH * imgW) / canvas.width;
        pdf.addImage(sliceData, 'PNG', 0, 0, imgW, sliceH);
      }

      pdf.save(filename);
    } finally {
      setExporting(false);
    }
  }, [filename]);

  return { exportPdf, exporting };
}

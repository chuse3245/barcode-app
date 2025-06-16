import React, { useEffect, useState } from 'react';
import axios from 'axios';
import JsBarcode from 'jsbarcode';
import { jsPDF } from 'jspdf';

const BatchBarcodeExport = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/items')
      .then(res => setItems(res.data))
      .catch(err => console.error('Failed to fetch items:', err));
  }, []);

  const exportToPDF = async () => {
    const pdf = new jsPDF();
    let y = 20;

    for (const item of items) {
      // 1. Create canvas
      const canvas = document.createElement('canvas');
      canvas.width = 300;
      canvas.height = 80;

      // 2. Draw barcode to canvas
      JsBarcode(canvas, item.asset_code, {
        format: 'CODE128',
        width: 2,
        height: 60,
        displayValue: true,
        fontSize: 14,
      });

      // 3. Convert to image AFTER barcode is rendered
      const img = canvas.toDataURL('image/png');

      // 4. Add to PDF
      pdf.setFontSize(12);
      pdf.text(`${item.item_name} (${item.asset_code})`, 10, y);
      pdf.addImage(img, 'PNG', 10, y + 5, 160, 40);
      y += 60;

      // 5. Add new page if needed
      if (y > 260) {
        pdf.addPage();
        y = 20;
      }
    }

    pdf.save("All_Barcodes_EGG_TANZANIA.pdf");
  };

  return (
    <div className="item-form">
      <h2>Export All Barcodes</h2>
      <button onClick={exportToPDF}>Download Batch PDF</button>
    </div>
  );
};

export default BatchBarcodeExport;

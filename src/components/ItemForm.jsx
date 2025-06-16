import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import JsBarcode from 'jsbarcode';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import './ItemForm.css';

const ItemForm = () => {
  const [form, setForm] = useState({
    item_name: '',
    category: '',
    location: '',
    purchase_date: '',
    status: 'Active',
  });

  const [generatedCode, setGeneratedCode] = useState('');
  const barcodeRef = useRef();

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    const { item_name, category, location, purchase_date, status } = form;

    if (!item_name || !category || !location || !purchase_date) {
      alert('Please fill in all fields');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/items', {
        item_name,
        category,
        location,
        purchase_date,
        status,
      });

      const asset_code = res.data?.asset_code;
      if (!asset_code) {
        console.error('Missing asset_code in response:', res.data);
        alert('Server response missing asset code. See console.');
        return;
      }

      setGeneratedCode(asset_code);
      alert('Item saved successfully!');
    } catch (err) {
      console.error('Error saving item:', err?.response?.data || err.message);
      alert('Failed to save. Check console for details.');
    }
  };

  // Regenerate barcode when generatedCode changes
  useEffect(() => {
    if (generatedCode) {
      const svgElement = document.getElementById('barcode');
      if (svgElement) {
        JsBarcode(svgElement, generatedCode, {
          format: 'CODE128',
          lineColor: '#000',
          width: 2,
          height: 60,
          displayValue: true,
          fontSize: 16,
        });
      }
    }
  }, [generatedCode]);

  const generatePDF = async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const canvas = await html2canvas(barcodeRef.current);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF();
    pdf.setFontSize(16);
    pdf.text('EGG TANZANIA - Office Asset', 10, 15);
    pdf.addImage(imgData, 'PNG', 10, 25, 180, 40);
    pdf.save(`${form.item_name || 'barcode'}.pdf`);
  };

  return (
    <div className="item-form">
      <h2>Register Office Item - EGG TANZANIA</h2>

      <label>Item Name</label>
      <input
        placeholder="e.g., Office Chair"
        value={form.item_name}
        onChange={e => handleChange('item_name', e.target.value)}
        required
      />

      <label>Category</label>
      <input
        placeholder="e.g., Furniture"
        value={form.category}
        onChange={e => handleChange('category', e.target.value)}
        required
      />

      <label>Location</label>
      <input
        placeholder="e.g., Room A1"
        value={form.location}
        onChange={e => handleChange('location', e.target.value)}
        required
      />

      <label>Purchase Date</label>
      <input
        type="date"
        value={form.purchase_date}
        onChange={e => handleChange('purchase_date', e.target.value)}
        required
      />

      <label>Status</label>
      <select value={form.status} onChange={e => handleChange('status', e.target.value)}>
        <option value="Active">Active</option>
        <option value="In Use">In Use</option>
        <option value="Disposed">Disposed</option>
      </select>

      <button type="button" onClick={handleSubmit}>
        Save & Generate Barcode
      </button>

      {generatedCode && (
        <>
          <div
            className="barcode-container"
            ref={barcodeRef}
            style={{ backgroundColor: '#fff', padding: '10px', marginTop: '20px' }}
          >
            <svg id="barcode"></svg>
            <p><strong>Asset Code:</strong> {generatedCode}</p>
          </div>

          <button type="button" onClick={generatePDF} className="download-btn">
            Download Barcode as PDF
          </button>
        </>
      )}
    </div>
  );
};

export default ItemForm;

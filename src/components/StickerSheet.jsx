import React, { useEffect, useState } from 'react';
import axios from 'axios';
import JsBarcode from 'jsbarcode';

const StickerSheet = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/items').then(res => setItems(res.data));
  }, []);

  useEffect(() => {
    items.forEach((item, i) => {
      JsBarcode(`#barcode-${i}`, item.asset_code, {
        format: 'CODE128',
        width: 2,
        height: 40,
        displayValue: true,
        fontSize: 14,
      });
    });
  }, [items]);

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '10px',
      padding: '20px'
    }}>
      {items.map((item, i) => (
        <div key={i} style={{
          border: '1px dashed #999',
          padding: '10px',
          textAlign: 'center',
          height: '100px'
        }}>
          <svg id={`barcode-${i}`}></svg>
          <div style={{ fontSize: '12px' }}>{item.item_name}</div>
        </div>
      ))}
    </div>
  );
};

export default StickerSheet;

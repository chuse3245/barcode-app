import React, { useState } from 'react';
import axios from 'axios';

const ScanSearch = () => {
  const [barcode, setBarcode] = useState('');
  const [item, setItem] = useState(null);

  const handleSearch = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/items/${barcode}`);
      setItem(res.data);
    } catch (err) {
      alert('Item not found');
      setItem(null);
    }
  };

  return (
    <div className="item-form">
      <h2>Scan or Enter Barcode</h2>
      <input
        placeholder="Scan barcode here"
        value={barcode}
        onChange={e => setBarcode(e.target.value)}
        onKeyPress={e => e.key === 'Enter' && handleSearch()}
      />
      <button onClick={handleSearch}>Search</button>

      {item && (
        <div className="barcode-container">
          <h3>Item Found:</h3>
          <p><strong>Name:</strong> {item.item_name}</p>
          <p><strong>Category:</strong> {item.category}</p>
          <p><strong>Location:</strong> {item.location}</p>
          <p><strong>Status:</strong> {item.status}</p>
          <p><strong>Code:</strong> {item.asset_code}</p>
        </div>
      )}
    </div>
  );
};

export default ScanSearch;

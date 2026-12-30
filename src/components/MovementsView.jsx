import { useState } from 'react';

export default function MovementsView({ products, movements, onRecord }) {
  let [index, setIndex] = useState(0);
  let [type, setType] = useState(1);
  let [qty, setQty] = useState('');
  let [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    let product = products[index];
    let change = type * Number(qty);

    if (product.qty + change < 0) {
      setMessage(`Only ${product.qty} units of ${product.name} available. Enter a smaller number.`);
      return;
    }

    onRecord(index, change);
    setMessage('Movement recorded.');
    setQty('');
  }

  function drawMovement(m) {
    let sign = '';
    if (m.change > 0) {
      sign = '+';
    }
    return (
      <tr key={m.id}>
        <td>{m.time}</td>
        <td>{m.name}</td>
        <td>{sign}{m.change}</td>
      </tr>
    );
  }

  return (
    <>
      <h1>Movements</h1>
      <form className="row" onSubmit={handleSubmit}>
        <select aria-label="Product" value={index} onChange={(e) => setIndex(Number(e.target.value))}>
          {products.map((p, i) => <option key={i} value={i}>{p.name}</option>)}
        </select>
        <select aria-label="Type" value={type} onChange={(e) => setType(Number(e.target.value))}>
          <option value="1">Goods in</option>
          <option value="-1">Goods out</option>
        </select>
        <input type="number" min="1" step="1" placeholder="Units" aria-label="Units" required
          value={qty} onChange={(e) => setQty(e.target.value)} />
        <button className="primary">Record movement</button>
      </form>
      <p role="status">{message}</p>

      <div className="scroll">
        <table>
          <thead><tr><th>Time</th><th>Product</th><th>Change</th></tr></thead>
          <tbody>
            {movements.map(drawMovement)}
            {movements.length === 0 && <tr><td colSpan="3">No movements yet. Record the first one above.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
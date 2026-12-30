import { useState } from 'react';

export default function StockView({ products, onAdd }) {
  let [search, setSearch] = useState('');
  let [onlyLow, setOnlyLow] = useState(false);

  /*How many products need restocking*/
  let lowCount = products.filter(function (p) { return p.qty < p.min; }).length;
  let summary = 'All products are stocked';
  if (lowCount > 0) {
    summary = `${lowCount} of ${products.length} products need restocking`;
  }

  /*Products that match the search box and the checkbox*/
  let visible = products.filter(function (p) {
    let matches = `${p.name} ${p.loc}`.toLowerCase().includes(search.toLowerCase());
    return matches && (!onlyLow || p.qty < p.min);
  });

  function handleSubmit(event) {
    event.preventDefault();
    let form = event.target;
    let data = new FormData(form);

    onAdd({
      name: data.get('name'),
      loc: data.get('loc'),
      qty: Number(data.get('qty')),
      min: Number(data.get('min'))
    });
    form.reset();
  }

  function drawRow(p) {
    let rowClass = '';
    let status = 'OK';
    if (p.qty < p.min) {
      rowClass = 'low';
      status = 'Low';
    }
    let width = Math.min(100, p.qty / (p.min * 2) * 100);

    return (
      <tr className={rowClass} key={products.indexOf(p)}>
        <td>{p.name}</td>
        <td>{p.loc}</td>
        <td>{p.qty}</td>
        <td>{p.min}</td>
        <td>
          <div className="gauge" aria-hidden="true"><i style={{ width: `${width}%` }}></i></div>
          {status}
        </td>
      </tr>
    );
  }

  return (
    <>
      <h1>{summary}</h1>
      <div className="row">
        <input type="search" placeholder="Search product or location" aria-label="Search"
          value={search} onChange={(e) => setSearch(e.target.value)} />
        <label>
          <input type="checkbox" checked={onlyLow} onChange={(e) => setOnlyLow(e.target.checked)} /> Low stock only
        </label>
      </div>

      <div className="scroll">
        <table>
          <thead><tr><th>Product</th><th>Location</th><th>Units</th><th>Minimum</th><th>Level</th></tr></thead>
          <tbody>
            {visible.map(drawRow)}
            {visible.length === 0 && <tr><td colSpan="5">No products match. Change the search or filter.</td></tr>}
          </tbody>
        </table>
      </div>

      <h2>Add a product</h2>
      <form className="row" onSubmit={handleSubmit}>
        <input name="name" placeholder="Product name" aria-label="Product name" required />
        <input name="loc" placeholder="Location, e.g. A-03" aria-label="Location" required />
        <input name="qty" type="number" min="0" step="1" placeholder="Units" aria-label="Units" required />
        <input name="min" type="number" min="1" step="1" placeholder="Minimum" aria-label="Minimum" required />
        <button className="primary">Add product</button>
      </form>
    </>
  );
}
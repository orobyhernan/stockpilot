import { useState } from 'react';
import Login from './components/Login.jsx';
import Header from './components/Header.jsx';
import StockView from './components/StockView.jsx';
import MovementsView from './components/MovementsView.jsx';

/*Sample data, later this will come from the server*/
let sampleProducts = [
  { name: 'Euro pallet', loc: 'A-01', qty: 120, min: 40 },
  { name: 'Stretch film roll', loc: 'B-04', qty: 12, min: 30 },
  { name: 'Cardboard box M', loc: 'B-07', qty: 540, min: 200 },
  { name: 'Packing tape', loc: 'C-02', qty: 18, min: 25 }
];

export default function App() {
  /*State: when it changes, React updates the page for us*/
  let [loggedIn, setLoggedIn] = useState(false);
  let [view, setView] = useState('stock');
  let [products, setProducts] = useState(sampleProducts);
  let [movements, setMovements] = useState([]);

  function logIn() {
    setLoggedIn(true);
  }

  function logOut() {
    window.location.reload();
  }

  function addProduct(newProduct) {
    setProducts([...products, newProduct]);
  }

  function recordMovement(index, change) {
    let product = products[index];

    let updated = products.map(function (item, i) {
      if (i === index) {
        return { ...item, qty: item.qty + change };
      }
      return item;
    });
    setProducts(updated);

    /*The newest movement goes first*/
    let movement = { id: Date.now(), time: new Date().toLocaleTimeString(), name: product.name, change: change };
    setMovements([movement, ...movements]);
  }

  if (!loggedIn) {
    return <Login onLogin={logIn} />;
  }

  return (
    <>
      <Header view={view} onChangeView={setView} onLogout={logOut} />
      <main>
        <section hidden={view !== 'stock'}>
          <StockView products={products} onAdd={addProduct} />
        </section>
        <section hidden={view !== 'moves'}>
          <MovementsView products={products} movements={movements} onRecord={recordMovement} />
        </section>
      </main>
    </>
  );
}
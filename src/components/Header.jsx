export default function Header({ view, onChangeView, onLogout }) {
  /*Marks the button of the view we are in*/
  function current(name) {
    if (view === name) {
      return 'page';
    }
    return undefined;
  }

  return (
    <header>
      <strong>StockPilot</strong>
      <button aria-current={current('stock')} onClick={() => onChangeView('stock')}>Stock</button>
      <button aria-current={current('moves')} onClick={() => onChangeView('moves')}>Movements</button>
      <button onClick={onLogout}>Sign out</button>
    </header>
  );
}
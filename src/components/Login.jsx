export default function Login({ onLogin }) {
  /*Demo login: there is no real check yet*/
  function handleSubmit(event) {
    event.preventDefault();
    onLogin();
  }

  return (
    <main>
      <form id="login" onSubmit={handleSubmit}>
        <h1>StockPilot</h1>
        <label htmlFor="user">Username</label>
        <input id="user" required autoComplete="username" />
        <label htmlFor="pass">Password</label>
        <input id="pass" type="password" required autoComplete="current-password" />
        <button className="primary">Sign in</button>
        <small>Demo: any username and password will work.</small>
      </form>
    </main>
  );
}
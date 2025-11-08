import Logo from "../assets/lws-logo 1.svg";

export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header-wrapper">
          <img src={Logo} alt="logo" className="logo" />
          <h1 className="name">Scoreboard</h1>
          <h5 className="total">Total</h5>
        </div>
      </div>
    </header>
  );
}

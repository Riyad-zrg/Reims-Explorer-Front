import "../assets/css/Hero.css";

/**
 *
 */
export default function Hero() {
  return (
    <div className="hero">
      <header>
        <h2 className="logo">Logo</h2>
        <nav className="navigation">
          <a href="#">Profil</a>
          <a href="#">Expeditions</a>
          <a href="#">Notifications</a>
          <a href="#">Map</a>
          <a href="#">Paramètre</a>
        </nav>
        <div className="login">
          <button>Login</button>
        </div>
      </header>
      <div className="content">
        <h1>Reims explorer</h1>
        <a href="#">Explorer</a>
      </div>
    </div>
  );
}

import "../assets/css/Hero.css";
import ComponentPreview from "../views/ComponentPreview.jsx";

/**
 *
 */
export default function Hero() {
  return (
    <div className="hero">
      <div className="page1">
        <header>
          <h2 className="logo">
            <img src="/src/assets/img/logo.png" alt="logo" />
          </h2>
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
      <div className="stats">
        <div className="intro-text">
          <h2>
            <span className="large-text">Explorer Reims</span><br />
            c'est plonger au cœur d'une ville riche en histoire,
            en saveurs et en découvertes inoubliables.
          </h2>
        </div>

        <ComponentPreview />
      </div>
    </div>
  );
}

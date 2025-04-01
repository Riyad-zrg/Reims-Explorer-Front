import "../../assets/css/RegisterForm.css";

/**
 * Register form to create an account
 * @returns {JSX.Element} the register form
 */
function RegisterForm() {
  return (
    <section className="registerForm">
      <div className="reimsExpl">
        <h1>Reims Explorer</h1>
        <div className={"trait"}></div>
      </div>
      <form>
        <h2>Créez votre compte</h2>
        <div>
          <label>Nom :</label>
          <input type="text" name="nom" required />
        </div>
        <div>
          <label>Prénom :</label>
          <input type="text" name="prenom" required />
        </div>
        <div>
          <label>Email :</label>
          <input type="email" name="email" required />
        </div>
        <div>
          <label>Mot de passe :</label>
          <input type="password" name="password" required />
        </div>
        <div>
          <label>Valider mot de passe :</label>
          <input type="password" name="password_bis" required />
        </div>
        <button type="submit">Créer un compte</button>
      </form>
    </section>
  );
}

export default RegisterForm;

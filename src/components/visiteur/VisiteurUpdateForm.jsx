/**
 * Visiteur Update Form
 * @returns {JSX.Element} the form
 */
function VisiteurUpdateForm() {
  return (
    <section className="visiteur-update">
      <div className="reimsExpl">
        <h1>Reims Explorer</h1>
        <div className={"trait"}></div>
      </div>
      <form className="visiteur-update-form">
        <h2>Modifiez votre profil</h2>
        <div className="form-group">
          <label>Email :</label>
          <input type="email" name="email" required />
        </div>

        <div className="form-group">
          <label>Nom :</label>
          <input type="text" name="nom" required />
        </div>

        <div className="form-group">
          <label>Prénom :</label>
          <input type="text" name="prenom" required />
        </div>

        <div className="form-group">
          <label>Date de naissance</label>
          <input type="date" name="dateNais" />
        </div>

        <div className="form-group">
          <label>Pays d&#39;origine</label>
          <input type="text" name="paysOrigine" />
        </div>

        <div className="form-group">
          <label>Ville d&#39;origine</label>
          <input type="text" name="villeOrigine" />
        </div>

        <div className="form-group">
          <label>Pseudo</label>
          <input type="text" name="pseudo" />
        </div>

        <button type="submit">Mettre à jour</button>
      </form>
    </section>
  );
}

export default VisiteurUpdateForm;

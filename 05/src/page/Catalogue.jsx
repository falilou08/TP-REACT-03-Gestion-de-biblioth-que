import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

const formaterPrix = (prix) =>
  `${new Intl.NumberFormat('fr-FR').format(prix)} FCFA`;

export default function Catalogue({ articles }) {
  return (
    <section className="catalogue">
      <div className="catalogue-heading">
        <h1>Notre Catalogue</h1>
        <Link className="button button-primary" to="/catalogue/nouveau">
          + Nouvel article
        </Link>
      </div>
      <div className="article-grid">
        {articles.map((article) => (
          <article className="article-card" key={article.id}>
            <span className="article-category">{article.categorie}</span>
            <h2>{article.nom}</h2>
            <p className="article-price">{formaterPrix(article.prix)}</p>
            <Link
              className="button button-dark article-details"
              to={`/catalogue/${article.id}`}
            >
              Voir les détails
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export function FicheArticle({ articles }) {
  const { articleId } = useParams();
  const article = articles.find((item) => item.id === articleId);

  if (!article) {
    return (
      <section className="content-card">
        <h1>Article introuvable</h1>
        <Link className="text-link" to="/catalogue">
          ← Retour au catalogue
        </Link>
      </section>
    );
  }

  return (
    <article className="content-card detail-card">
      <span className="article-category">{article.categorie}</span>
      <h1>{article.nom}</h1>
      <p className="detail-price">{formaterPrix(article.prix)}</p>
      {article.description && (
        <p className="detail-description">{article.description}</p>
      )}
      <Link className="text-link" to="/catalogue">
        ← Retour au catalogue
      </Link>
    </article>
  );
}

export function AjouterArticle({ onAjouter }) {
  const navigate = useNavigate();
  const [nom, setNom] = useState('');
  const [categorie, setCategorie] = useState('Informatique');
  const [prix, setPrix] = useState('');
  const [description, setDescription] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    onAjouter({
      nom: nom.trim(),
      categorie,
      prix: Number(prix),
      description: description.trim(),
    });
    navigate('/catalogue');
  }

  return (
    <section className="content-card form-card">
      <h1>Ajouter un nouvel article</h1>
      <form className="article-form" onSubmit={handleSubmit}>
        <label htmlFor="article-name">Nom de l&apos;article</label>
        <input
          id="article-name"
          name="nom"
          type="text"
          placeholder="Ex: Souris"
          value={nom}
          onChange={(event) => setNom(event.target.value)}
          required
        />

        <label htmlFor="article-category">Catégorie</label>
        <select
          id="article-category"
          name="categorie"
          value={categorie}
          onChange={(event) => setCategorie(event.target.value)}
        >
          <option>Informatique</option>
          <option>Périphériques</option>
          <option>Accessoires</option>
        </select>

        <label htmlFor="article-price">Prix (en FCFA)</label>
        <input
          id="article-price"
          name="prix"
          type="number"
          min="0"
          step="1"
          placeholder="Ex: 15000"
          value={prix}
          onChange={(event) => setPrix(event.target.value)}
          required
        />

        <label htmlFor="article-description">Description</label>
        <textarea
          id="article-description"
          name="description"
          placeholder="Caractéristiques principales..."
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <div className="form-actions">
          <button
            className="button button-plain"
            type="button"
            onClick={() => navigate('/catalogue')}
          >
            Annuler
          </button>
          <button className="button button-primary" type="submit">
            Enregistrer l&apos;article
          </button>
        </div>
      </form>
    </section>
  );
}
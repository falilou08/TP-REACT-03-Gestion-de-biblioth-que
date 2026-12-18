import Accueil from './page/Accueil';
import Catalogue, { AjouterArticle, FicheArticle } from './page/Catalogue';
import Contact from './page/Contact';
import { useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import './App.css';

const articlesInitiaux = [
  {
    id: 'ordinateur-portable-pro-14',
    categorie: 'Informatique',
    nom: 'Ordinateur Portable Pro 14',
    prix: 450000,
    description:
      'Processeur rapide, 16 Go de RAM et SSD 512 Go, idéal pour le développement.',
  },
  {
    id: 'ecran-ips-27-pouces',
    categorie: 'Périphériques',
    nom: 'Écran IPS 27 pouces',
    prix: 135000,
    description: 'Écran IPS 27 pouces offrant une image nette et des couleurs fidèles.',
  },
  {
    id: 'clavier-mecanique-sans-fil',
    categorie: 'Accessoires',
    nom: 'Clavier Mécanique Sans Fil',
    prix: 45000,
    description: 'Clavier mécanique sans fil, confortable pour le travail au quotidien.',
  },
];

export default function App() {
  const [articles, setArticles] = useState(articlesInitiaux);

  function ajouterArticle(article) {
    setArticles((articlesActuels) => [
      ...articlesActuels,
      { ...article, id: `${Date.now()}` },
    ]);
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <nav className="navbar">
          <div className="nav-inner">
            <NavLink className="brand" to="/">
              MonApp
            </NavLink>
            <div className="nav-links">
              <NavLink to="/" end>Accueil</NavLink>
              <NavLink to="/catalogue" end>Catalogue</NavLink>
              <NavLink to="/contact">Contact</NavLink>
            </div>
          </div>
        </nav>
        <main className="page-container">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/catalogue" element={<Catalogue articles={articles} />} />
            <Route
              path="/catalogue/nouveau"
              element={<AjouterArticle onAjouter={ajouterArticle} />}
            />
            <Route
              path="/catalogue/:articleId"
              element={<FicheArticle articles={articles} />}
            />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
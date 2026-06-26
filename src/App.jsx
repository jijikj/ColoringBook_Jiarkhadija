import React from 'react';
import Hero from './components/Hero';

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Tu pourras ajouter une Barre de navigation ici plus tard <Navbar /> */}
      
      {/* Affiche le bloc Hero corrigé */}
      <Hero />
      
      {/* Tu pourras ajouter ta galerie de livres ici <Boutique /> */}
    </div>
  );
}

export default App;
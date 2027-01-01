import React from 'react';
import Header from '../components/Header';

const HomePage: React.FC = () => {
  return (
    <div>
      <Header />
      <main className="container mx-auto p-4">
        <section className="mb-12">
          <h1 className="text-3xl font-bold mb-4">Bienvenue sur mon Portfolio</h1>
          <p className="text-lg text-gray-600">Développeur web full-stack spécialisé en React et TypeScript</p>
        </section>
        
        <section>
          <h2 className="text-2xl font-bold mb-4">Mes Projets</h2>
          <p className="mb-6">Découvrez mes derniers projets de sites web avec React SSR et TypeScript</p>
          
          {/* Ici on insérerait le composant ProjectList */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gray-100 p-6 rounded-lg text-center">
              <h3 className="font-bold text-lg mb-2">Projet 1</h3>
              <p className="text-gray-600">Description du projet 1</p>
            </div>
            <div className="bg-gray-100 p-6 rounded-lg text-center">
              <h3 className="font-bold text-lg mb-2">Projet 2</h3>
              <p className="text-gray-600">Description du projet 2</p>
            </div>
            <div className="bg-gray-100 p-6 rounded-lg text-center">
              <h3 className="font-bold text-lg mb-2">Projet 3</h3>
              <p className="text-gray-600">Description du projet 3</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
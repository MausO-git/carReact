// import logo from './logo.svg';
import './App.css';
import Headers from './components/Headers';
import { useState, useEffect } from 'react';

function App() {

  const [state, setState] = useState(0);
  const [league, setLeague] = useState({
    membre1: {
      nom: "Batman",
      age: 45
    },
  })
  // Fonction pour modifier le state
  // setState()
  // setLeague()

  return (
    <>
      <Headers />
      <h1>Home Page</h1>
      <div>Valeur du state (state): {state}</div>
      <div>Valeur du state (league.membre1): {league.membre1.nom}</div>
    </>
  );
}

export default App;

// import logo from './logo.svg';
import './App.css';
import Headers from './components/Headers';
import { useState, useEffect } from 'react';

function App() {

  const [valeur, setValeur] = useState(0);
  const [fruit, setFruit] = useState("Orange");
  const [league, setLeague] = useState({
    membre1: {
      nom: "Batman",
      age: 45
    },
  })
  // Fonction pour modifier le state
  // setState()
  // setFruit()
  // setLeague()

  useEffect(() => {
    console.log('update fruit')
  }, [fruit])

  const handleClick = () =>{
    setFruit("Pomme")
  }
  const handleClick2 = () =>{
    console.log({valeur})
    setValeur(2)
  }

  return (
    <>
      <Headers />
      <h1>Home Page</h1>
      <div>Valeur du state (valeur): {valeur}</div>
      <div>Valeur du state (fuit): {fruit}</div>
      <div>Valeur du state (league.membre1): {league.membre1.nom}</div>
      <button onClick={handleClick}>Changer fruit</button>
      <button onClick={handleClick2}>Changer state</button>
    </>
  );
}

export default App;

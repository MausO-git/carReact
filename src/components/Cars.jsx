import { Link } from "react-router-dom";
import Headers from "./Headers";
import { useState } from "react";

const Cars = () => {
    const [cars, setCars] = useState({
        car1: {
            name: "Voiture"
        }
    })
    return (
        <>
            <Headers />
            <h1>Liste des voitures</h1>
            <Link to="/">Retour</Link>
        </>
    )
}

export default Cars;
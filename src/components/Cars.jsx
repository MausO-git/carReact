import { Link, Outlet } from "react-router-dom";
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
            <div className="container">
                <h1>Liste des voitures</h1>
                {/* <button className="btn btn-primary">
                    <Link to="/" className="noLink white">Retour</Link>
                </button> */}
                <input type="text" />
                <ul>
                    <li><Link to="/cars/Guilia">Alfa Romeo Giulia</Link></li>
                    <li><Link to="/cars/Tonale">Alfa Romeo Tonale</Link></li>
                    <li><Link to="/cars/Giullieta">Alfa Romeo Giullieta</Link></li>
                    <Outlet />
                </ul>
            </div>
        </>
    )
}

export default Cars;
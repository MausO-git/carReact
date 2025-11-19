import { Link } from "react-router-dom";
import Headers from "./Headers";

const NewCar = () => {
    return (
        <>
            <Headers />
            <h1>Ajout d'une voiture</h1>
            <button className="btn btn-primary">
                <Link to="/" className="noLink white">Retour</Link>
            </button>
        </>
    )
}

export default NewCar;
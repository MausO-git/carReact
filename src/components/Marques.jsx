import { Link } from "react-router-dom";
import Headers from "./Headers";

const Marques = () => {
    return (
        <>
            <Headers />
            <h1>Liste des marques</h1>
            <ul>
                <li><Link to="/marques/Alfa">Alfa</Link></li>
            </ul>
            <button className="btn btn-primary">
                <Link to="/" className="noLink white">Retour</Link>
            </button>
        </>
    )
}

export default Marques;
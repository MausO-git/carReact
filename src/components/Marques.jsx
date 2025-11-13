import { Link } from "react-router-dom";
import Headers from "./Headers";

const Marques = () => {
    return (
        <>
            <Headers />
            <h1>Liste des marques</h1>
            <Link to="/">Retour</Link>
        </>
    )
}

export default Marques;
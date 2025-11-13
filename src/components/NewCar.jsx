import { Link } from "react-router-dom";
import Headers from "./Headers";

const NewCar = () => {
    return (
        <>
            <Headers />
            <h1>Ajout d'une voiture</h1>
            <Link to="/">Retour</Link>
        </>
    )
}

export default NewCar;
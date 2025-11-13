import { Link } from "react-router-dom";
import Headers from "./Headers";

const NotFound = () => {
    return (
        <>
            <Headers />
            <h1>Il n'y a rien sur cette URL</h1>
            <Link to="/">Retour</Link>
        </>
    )
}

export default NotFound;
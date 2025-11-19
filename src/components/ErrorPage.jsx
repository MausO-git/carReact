import { useRouteError } from "react-router-dom";
import { Link } from "react-router-dom";

function ErrorPage(props) {
    const error = useRouteError();
    console.log(error);
    return (
        <div className="container">
            <h1>Oups ! Une erreur est survenue</h1>
            <p>
                <i>{error.status} - {error.statusText}</i>
            </p>
            <p>{error.error.message}</p>
            <button className="btn btn-primary">
                <Link to="/" className="noLink white">Retour</Link>
            </button>
        </div>
    );
}

export default ErrorPage;
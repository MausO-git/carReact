import { Link } from "react-router-dom";
const Headers = () => {
    return ( 
        <>
            <ul className="nav">
                <li className="nav-item">
                    <Link to="/" className="nav-link active">Home</Link>
                </li>
                <li className="nav-item">
                    <Link to="/cars" className="nav-link active">Cars</Link>
                </li>
                <li class="nav-item">
                    <Link to="/cars/new" className="nav-link active">Ajout d'une voiture</Link>
                </li>
                <li class="nav-item">
                    <Link to="/marques" className="nav-link active">Marques</Link>
                </li>
            </ul>
        </>
     );
}
 
export default Headers;
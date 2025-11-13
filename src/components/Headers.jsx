import { Link } from "react-router-dom";
const Headers = () => {
    return ( 
        <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/cars">Cars</Link></li>
            <li><Link to="/cars/new">Ajout d'une voiture</Link></li>
            <li><Link to="/marques">Marques</Link></li>
        </ul>
     );
}
 
export default Headers;
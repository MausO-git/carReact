import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import Headers from "./Headers";

const Marque = () => {
    let { brand } = useParams()
    return ( 
        <>
            <Headers />
            <h1>La marque : { brand }</h1>
            <button className="btn btn-primary">
                <Link to="/marques" className="noLink white">Retour</Link>
            </button>
        </>
     );
}
 
export default Marque;
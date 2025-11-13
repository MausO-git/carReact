import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import Headers from "./Headers";

const Marque = () => {
    let { brand } = useParams()
    return ( 
        <>
            <Headers />
            <h1>La marque : { brand }</h1>
            <Link to="/marques">Retour</Link>
        </>
     );
}
 
export default Marque;
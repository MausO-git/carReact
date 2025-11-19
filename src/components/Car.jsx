import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

const Car = (props) => {
    let { name } = useParams()
    return ( 
        <>
            <h1>La voiture : { name }</h1>
            <button className="btn btn-primary">
                <Link to="/cars" className="noLink white">Retour</Link>
            </button>
        </>
     );
}
 
export default Car;
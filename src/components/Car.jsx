import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

const Car = (props) => {
    let { name } = useParams()
    return ( 
        <>
            <h1>La voiture : { name }</h1>
            <Link to="/cars">Retour</Link>
        </>
     );
}
 
export default Car;
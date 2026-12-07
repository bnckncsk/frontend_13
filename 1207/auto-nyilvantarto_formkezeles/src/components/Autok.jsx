import Auto from "./Auto";
import { listaz, torol } from "../data";

export default function Autok({autok, setAutok}){
    async function handleTorles(id){
        try {
            await torol(id);
            setAutok(await listaz());
        } catch(err) {
            console.log(err.message);
        }
    }

    return (
        autok.map( a => <Auto key={a.id} {...a} onTorles={ () => handleTorles(a.id) } /> )
    );
}
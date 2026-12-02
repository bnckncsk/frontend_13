import { useRef } from "react";
import { felvesz, listaz } from "../data";

export default function UjAuto({ autok, setAutok }){
    const rendszamRef = useRef();
    const evjaratRef = useRef();
    const fogyasztasRef = useRef();

    async function onSave() {
        const inputAuto = {
            rendszam: rendszamRef.current.value.trim(),
            evjarat: Number(evjaratRef.current.value),
            fogyasztas: Number(fogyasztasRef.current.value)
        };

        if (!inputAuto.rendszam) {
            alert('Hianyzo rendszam');
            return;
        }
        if (autok.find(a => a.rendszam === inputAuto.rendszam)) {
            alert('Ez a rendszam mar szerepel!');
            return;
        }

        try {
            await felvesz(inputAuto);
            setAutok(await listaz());

            rendszamRef.current.value = '';
            evjaratRef.current.value = '';
            fogyasztasRef.current.value = '';
        } catch (err) {
            alert(err.message);
        }
    }

    return (
        <form>
            <table>
                <tbody>
                    <tr>
                        <td>Rendszám:</td>
                        <td>
                            <input type="text" ref={rendszamRef} placeholder="ABC-123"/>
                        </td>
                    </tr>
                    <tr>
                        <td>Évjárat:</td>
                        <td>
                            <input type="number" min="1900" ref={evjaratRef} placeholder="2026"/>
                        </td>
                    </tr>
                    <tr>
                        <td>Fogyasztás:</td>
                        <td>
                            <input type="number" step="0.1" min="0.1" ref={fogyasztasRef} placeholder="5.6"/>
                        </td>
                    </tr>
                    <tr>
                        <td colSpan="2">
                            <button onClick={onSave} type="button">Mentés</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </form>
    );
}
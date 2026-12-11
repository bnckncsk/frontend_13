import { useState } from "react";
import { useRef } from "react";
import { useAuto } from "../AutoContext";

export default function UjAuto() {
  const {autok, setAutok} = useAuto();

  const input = {
    rendszam: useRef(),
    evjarat: useRef(),
    fogyasztas: useRef(),
  };

  const [inputError, setInputError] = useState({
    rendszam: null,
    evjarat: null,
    fogyasztas: null
  });

  async function onSave(event) {
    event.preventDefault();

    const rv = rendszamValidate();
    const ev = evjaratValidate();
    const fv = fogyasztasValidate();

    if( !rv || !ev || !fv )
      return;

    const inputAuto = {
      rendszam: input.rendszam.current.value,
      evjarat: +input.evjarat.current.value,
      fogyasztas: +input.fogyasztas.current.value,
    };
    
    const response = await fetch("http://localhost:3000/uj-auto", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(inputAuto)
    });

    if(response.ok){
      setAutok( prev =>{
        return [...prev, inputAuto]
      });      
    }

  }

  function evjaratValidate(){
    const evjarat = +input.evjarat.current.value;
    const valid = evjarat >=  1960 && evjarat <= (new Date()).getFullYear();
    
    setInputError( prev => {
        return {
          ...prev,
          evjarat: valid ? null : "Nem megfelelő az évszám!"
        }
    });   

    return valid;
  }

  function fogyasztasValidate(){
    const fogyasztas = +input.fogyasztas.current.value;
    const valid = fogyasztas >=  2 && fogyasztas <= 30;
    
    setInputError( prev => {
        return {
          ...prev,
          fogyasztas: valid ? null : "Nem megfelelő a fogyasztás!"
        }
    });   

    return valid;
  }

  function rendszamValidate(){
    const rendszam = input.rendszam.current.value;
    const pattern = /^[A-Z]{3,4}-[0-9]{3}$/;
    const valid = pattern.test(rendszam);

    setInputError( prev =>{
      return {
        ...prev,
        rendszam: valid ? null : "Nem megfelelő formátum!"
      }
    });

    return valid;
  }

  return (
    <form onSubmit={onSave}>
      <table>
        <tbody>
          <tr>
            <td>Rendszám:</td>
            <td>
              <input type="text" ref={input.rendszam} placeholder="ABC-123" onBlur={rendszamValidate} />
            </td>
            <td>
              <span className="error">{inputError.rendszam}</span>
            </td>
          </tr>
          <tr>
            <td>Évjárat:</td>
            <td>
              <input type="number" ref={input.evjarat} placeholder="2026" onBlur={evjaratValidate} />
            </td>
            <td>
              <span className="error">{inputError.evjarat}</span>
            </td>
          </tr>
          <tr>
            <td>Fogyasztás:</td>
            <td>
              <input
                type="number"
                step="0.1"
                ref={input.fogyasztas}
                placeholder="5.6"
                onBlur={fogyasztasValidate}
              />
            </td>
            <td>
              <span className="error">{inputError.fogyasztas}</span>
            </td>
          </tr>
          <tr>
            <td colSpan="2">
              <button type="submit">Mentés</button>
            </td>
          </tr>
        </tbody>
      </table>
    </form>
  );
}

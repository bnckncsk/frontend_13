import { useContext } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";

// 1.
const AutoContext = createContext(null);

// 2.
export const AutoProvider = ({ children }) => {
  const [autok, setAutok] = useState([]);

  async function handleTorles(rendszam) {
    const response = await fetch("http://localhost:3000/autok", {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({rendszam: rendszam})
    });
    
    if(response.ok){
        setAutok( prev =>{
            return prev.filter( a => a.rendszam != rendszam)
        });
    }
  }


  useEffect(() => {
    async function getAutok() {
      const response = await fetch("http://localhost:3000/autok");
      const data = await response.json();

      setAutok(data.autok);
    }
    getAutok();
  }, []);

  return(
    <AutoContext.Provider value={{autok, setAutok, handleTorles }} >
        {children}
    </AutoContext.Provider>
  );
};


// 3. Készítünk egy saját hook-ot
export const useAuto = () =>{
    const context = useContext(AutoContext);
    return context;
}
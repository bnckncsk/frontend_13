import { useEffect } from "react";
import Auto from "./Auto";
import { useState } from "react";
import { useAuto } from "../AutoContext";

export default function Autok() {
  const {autok, setAutok, handleTorles} = useAuto();

  return (
    autok.length > 0 &&
    autok.map((a) => (
      <Auto key={a.rendszam} {...a} onTorles={ () => handleTorles(a.rendszam) } />
    ))
  );
}

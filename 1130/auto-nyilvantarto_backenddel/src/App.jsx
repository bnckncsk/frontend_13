import { useEffect, useState } from 'react'
import './App.css'

import Autok from './components/Autok'
import { listaz } from './data'
import UjAuto from './components/UjAuto';

function App() {
  const [autok, setAutok] = useState([]);

  useEffect(() => {
    listaz()
      .then(setAutok)
      .catch(err => console.log(err.message));
  }, []);

  return (
    <>
      <header>
        <h1>Autó nyilvántartó</h1>
      </header>
      <main>
        <section style={{width: "60%"}}>
          <h2>Autók listája</h2>
          <div id="autok">
            <Autok autok={autok} setAutok={setAutok} />
          </div>
        </section>
        <section id="uj-autok">
          <h2>Autó felvétele</h2>
          <UjAuto autok={autok} setAutok={setAutok}/>
        </section>
      </main>
    </>
  )
}

export default App

import React from "react";
import { pokemon } from "./data/pokemon.js";
import PokemonCard from "./components/PokemonCard.jsx";
import styles from "./page.module.scss";
import Pokedex from "./components/Pokedex.jsx";
export default function Home() {
  const heading = React.createElement("h1", { className: styles.heading }, "Welcome to the Pokedex");

  const headingJSX = <h1 className={styles.heading}>Witaj w Pokedexie</h1>;
  const useJSX = true;
  return (
    <main className={styles.main}>
      {useJSX ? headingJSX : heading}


      <Pokedex />
    </main>
  );
}

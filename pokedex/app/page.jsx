import React from "react";
import { pokemon } from "./data/pokemon.js";
import PokemonCard from "./components/PokemonCard.jsx";
import styles from "./page.module.scss";
export default function Home() {
  const heading = React.createElement("h1", { className: styles.heading }, "Welcome to the Pokedex");

  const headingJSX = <h1 className={styles.heading}>Witaj w Pokedexie</h1>;
  const useJSX = true;
  return (
    <main className={styles.main}>
      {useJSX ? headingJSX : heading}

      <div className={styles.grid}>
        {pokemon.map((poke) => (
          <PokemonCard
            key={poke.id}
            id={poke.id}
            image={`/pokemon/${poke.id}.png`}
            name={poke.name}
            types={poke.types}
          />
        ))}
      </div>

    </main>
  );
}

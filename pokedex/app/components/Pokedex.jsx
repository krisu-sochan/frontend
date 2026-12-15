"use client";

import { useState, useRef, useEffect } from "react";
import { pokemon } from "../data/pokemon";
import PokemonCard from "./PokemonCard";
import styles from "../page.module.scss";
import { useCaughtPokemon } from "../hooks/useCaughtPokemon";

export default function Pokedex() {
    const [query, setQuery] = useState("");
    const [selectedType, setSelectedType] = useState("all");

    const types = [...new Set(pokemon.flatMap((poke) => poke.types))];

    const { caughtPokemon, toggleCaught } = useCaughtPokemon();

    const searchRef = useRef(null);

    useEffect(() => {
        searchRef.current.focus();
    }, []);

    const visiblePokemon = pokemon.filter((poke) =>
        poke.name.toLowerCase().includes(query.toLowerCase()) &&
        (selectedType === "all" || poke.types.includes(selectedType))
    );

    return (
        <div>
            <div className={styles.filters}>
                <input
                    ref={searchRef}
                    type="text"
                    placeholder="Wyszukaj Pokemona"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className={styles.search}
                />

                <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className={styles.select}
                >
                    <option value="all">Wszystkie typy</option>

                    {types.map((type) => (
                        <option key={type} value={type}>
                            {type}
                        </option>
                    ))}
                </select>
            </div>

            <p className={styles.counter}>
                {visiblePokemon.length} Pokemonów znaleziono.
            </p>

            {visiblePokemon.length === 0 ? (
                <p className={styles.empty}>
                    Nie znaleziono takich Pokemonów.
                </p>
            ) : (
                <div className={styles.grid}>
                    {visiblePokemon.map((poke) => (
                        <PokemonCard
                            key={poke.id}
                            id={poke.id}
                            image={`/pokemon/${poke.id}.png`}
                            name={poke.name}
                            types={poke.types}
                            caught={caughtPokemon.includes(poke.id)}
                            onCatch={() => toggleCaught(poke.id)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
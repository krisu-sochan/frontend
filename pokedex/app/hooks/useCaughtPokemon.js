import { useState, useEffect } from "react";

export function useCaughtPokemon() {
    const [caughtPokemon, setCaughtPokemon] = useState([]);
    const [loaded, setLoaded] = useState(false);
    useEffect(() => {
        const sorted = localStorage.getItem("caughtPokemon");
        if (sorted) {
            setCaughtPokemon(JSON.parse(sorted));
        }
        setLoaded(true);
    }, []);
    useEffect(() => {
        if (loaded) {
            localStorage.setItem("caughtPokemon", JSON.stringify(caughtPokemon));

        }

    }, [caughtPokemon, loaded]);

    function toggleCaught(id) {
        setCaughtPokemon((previous) =>
            previous.includes(id)
                ? previous.filter((pokemonId) => pokemonId !== id)
                : [...previous, id]
        );
    }

    return { caughtPokemon, toggleCaught };
}
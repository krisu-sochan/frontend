import { pokemon } from "../../data/pokemon";
import PokemonCard from "../../components/PokemonCard";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./page.module.scss";

export default async function PokemonDetails({ params }) {
    const { id } = await params;
    const selectedPokemon = pokemon.find((pokemon) => pokemon.id === Number(id));
    if (!selectedPokemon) {
        notFound();
    }
    return (<main className={styles.main}>
        <h1 className={styles.heading}>Pokemon details</h1>

        <PokemonCard
            id={selectedPokemon.id}
            image={`/pokemon/${selectedPokemon.id}.png`}
            name={selectedPokemon.name}
            types={selectedPokemon.types}
        />

        <Link href="/" className={styles.backLink}>Powrót do listy</Link>
    </main>
    );
}

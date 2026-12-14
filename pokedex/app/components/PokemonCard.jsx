import Link from "next/link";
import styles from "./PokemonCard.module.scss";
import CatchButton from "./CatchButton";

export default function PokemonCard({ id, image, name, types }) {
    return (
        <div className={styles.card}>
            <Link
                href={`/pokemon/${id}`}
                className={styles.cardLink}
            >
                <img
                    className={styles.image}
                    src={image}
                    alt={name}
                />

                <h2 className={styles.name}>{name}</h2>

                <div className={styles.types}>
                    {types.map((type) => (
                        <span
                            key={type}
                            className={`${styles.type} ${styles[type]}`}
                        >
                            {type}
                        </span>
                    ))}
                </div>
            </Link>

            <CatchButton />
        </div>
    );
}
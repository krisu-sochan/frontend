"use client";

import { useState } from "react";
import styles from "./CatchButton.module.scss";

export default function CatchButton() {
    const [caught, setCaught] = useState(false);

    return (
        <button
            type="button"
            className={`${styles.button} ${caught ? styles.caught : ""}`}
            onClick={() => setCaught(!caught)}
        >
            {caught ? "Złapany!" : "Złap!"}
        </button>
    );
}
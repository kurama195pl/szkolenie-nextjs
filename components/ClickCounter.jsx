"use client";

import { useState } from "react";

export default function ClickCounter() {
    const [count, setCount] = useState(0);

    function handleClick() {
        setCount(count + 1);
    }

    return (
        <div className="flex flex-col items-center gap-4">
            <button
                onClick={handleClick}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
                Kliknij mnie!
            </button>
            <p className="text-zinc-600 dark:text-zinc-400">Liczba kliknięć: {count}</p>
        </div>
    );
}
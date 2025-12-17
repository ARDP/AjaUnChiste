"use client";

import { useEffect, useState } from "react";
import { getMixedJoke } from "../app/services/JokeService";

export default function JokeCard() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadJoke() {
    setLoading(true);
    const data = await getMixedJoke();
    setJoke(data);
    setLoading(false);
  }

  useEffect(() => {
    loadJoke();
  }, []);

  return (
    <div className="bg-gray-100 rounded-xl p-6 max-w-md w-full text-center shadow">
      {loading && <p>Buscando una risa… 😄</p>}

      {!loading && joke?.type === "single" && (
        <p className="text-lg">{joke.joke}</p>
      )}

      {!loading && joke?.type === "twopart" && (
        <>
          <p className="font-semibold mb-2">{joke.setup}</p>
          <p>{joke.delivery}</p>
        </>
      )}

      <button
        onClick={loadJoke}
        className="mt-6 px-4 py-2 bg-black text-white rounded-lg hover:opacity-80"
      >
        Dame otro
      </button>
    </div>
  );
}

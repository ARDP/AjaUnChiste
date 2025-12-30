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
    let mounted = true;

    async function loadInitialJoke() {
      const data = await getMixedJoke();
      if (mounted) {
        setJoke(data);
        setLoading(false);
      }
    }

    loadInitialJoke();
    return () => (mounted = false);
  }, []);

  return (
    <div className="bg-gray-100 md:bg-gray-900 rounded-xl p-6 max-w-md w-full text-center shadow">
      {loading && (
        <p className="text-gray-700 md:text-gray-300">
          Buscando una risa… 😄
        </p>
      )}

      {!loading && joke?.type === "single" && (
        <p className="text-lg text-gray-900 md:text-gray-100">
          {joke.joke}
        </p>
      )}

      {!loading && joke?.type === "twopart" && (
        <>
          <p className="font-semibold mb-2 text-gray-900 md:text-gray-100">
            {joke.setup}
          </p>
          <p className="text-gray-900 md:text-gray-100">
            {joke.delivery}
          </p>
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

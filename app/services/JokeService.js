
const localJokes = [
  "¿Cuál es el colmo de un tomate? Que lo dejen plantado.",
  "¿Por qué el lápiz está feliz? Porque encontró su punto.",
  "Si los fantasmas usan ropa, ¿las lavan o las aspiran?"
];

export async function getMixedJoke() {
  // Elegir aleatoriamente si será local o API
  const useLocal = Math.random() < 0.4; // 40% local, 60% API
  if (useLocal) {
    const randomIndex = Math.floor(Math.random() * localJokes.length);
    return { type: "single", joke: localJokes[randomIndex] };
  } else {
    // Traer del API
    const res = await fetch(
      "https://v2.jokeapi.dev/joke/Any?lang=es&safe-mode",
      { cache: "no-store" }
    );
    return res.json();
  }
}
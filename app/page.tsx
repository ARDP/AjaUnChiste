import JokeCard from "@/components/JokeCard"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold mb-6">Ajá, toma tu chiste pues</h1>
      
      <JokeCard />
    </main>
  )
}

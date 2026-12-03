import { useEffect, useState } from 'react'

type Screen = {
  id: number
  name: string
}

function App() {
  const [screens, setScreens] = useState<Screen[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('http://localhost:5224/api/screens')
      .then((res) => res.json())
      .then((data: Screen[]) => setScreens(data))
      .catch((err) => setError(String(err)))
  }, [])

  return (
    <main className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-6">Vitrin</h1>

      {error && <p className="text-red-400">Hata: {error}</p>}

      <ul className="space-y-2">
        {screens.map((screen) => (
          <li key={screen.id} className="bg-slate-800 rounded-lg p-4">
            {screen.name}
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
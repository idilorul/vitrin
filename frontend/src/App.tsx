import { useQuery } from "@tanstack/react-query";
import { getScreens } from "./api/screens";
import AddScreenForm from "./components/AddScreenForm";

function App() {
  const { data: screens, isPending, isError, error } = useQuery({
    queryKey: ["screens"],
    queryFn: getScreens,
  });

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="mb-6 text-3xl font-bold text-gray-900">Vitrin</h1>
      
      <AddScreenForm />

      {isPending && <p className="text-gray-500">Yükleniyor...</p>}

      {isError && (
        <p className="rounded bg-red-50 p-3 text-red-700">
          Hata: {error.message}
        </p>
      )}

      {screens && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {screens.map((screen) => (
            <div key={screen.id} className="rounded-xl bg-white p-5 shadow">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">{screen.name}</h2>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    screen.isOnline
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {screen.isOnline ? "Çevrimiçi" : "Çevrimdışı"}
                </span>
              </div>
              <p className="mt-1 text-sm text-gray-500">{screen.location}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
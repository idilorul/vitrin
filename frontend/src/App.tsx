import { useQuery } from "@tanstack/react-query";
import { getScreens } from "./api/screens";
import AddScreenForm from "./components/AddScreenForm";
import MediaGallery from "./components/MediaGallery";
import ScreenCard from "./components/ScreenCard";
import UploadMediaForm from "./components/UploadMediaForm";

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

      {screens?.length === 0 && (
        <p className="text-gray-500">Henüz ekran yok. Yukarıdan ekleyebilirsin.</p>
      )}

      {screens && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {screens.map((screen) => (
            <ScreenCard key={screen.id} screen={screen} />
          ))}
        </div>
      )}

      <h2 className="mt-10 mb-4 text-xl font-semibold text-gray-900">Medya</h2>
      <UploadMediaForm />
      <MediaGallery />
    </div>
  );
}

export default App;
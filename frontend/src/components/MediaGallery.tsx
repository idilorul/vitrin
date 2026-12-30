import { useQuery } from "@tanstack/react-query";
import { getMedia } from "../api/media";
import { API_URL } from "../api/screens";

function MediaGallery() {
  const { data: items, isPending, isError, error } = useQuery({
    queryKey: ["media"],
    queryFn: getMedia,
  });

  if (isPending) {
    return <p className="text-gray-500">Yükleniyor...</p>;
  }

  if (isError) {
    return (
      <p className="rounded bg-red-50 p-3 text-red-700">
        Hata: {error.message}
      </p>
    );
  }

  if (items.length === 0) {
    return <p className="text-gray-500">Henüz medya yok.</p>;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.id} className="overflow-hidden rounded-xl bg-white shadow">
          {item.contentType.startsWith("video/") ? (
            <video
              src={`${API_URL}${item.url}`}
              controls
              className="h-40 w-full bg-black object-contain"
            />
          ) : (
            <img
              src={`${API_URL}${item.url}`}
              alt={item.fileName}
              className="h-40 w-full object-cover"
            />
          )}
          <p className="truncate p-3 text-sm text-gray-700">{item.fileName}</p>
        </div>
      ))}
    </div>
  );
}

export default MediaGallery;
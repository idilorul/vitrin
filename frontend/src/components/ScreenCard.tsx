import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteScreen, type Screen } from "../api/screens";

function ScreenCard({ screen }: { screen: Screen }) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: deleteScreen,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["screens"] });
    },
  });

  function handleDelete() {
    if (window.confirm(`"${screen.name}" silinsin mi?`)) {
      mutation.mutate(screen.id);
    }
  }

  return (
    <div className="rounded-xl bg-white p-5 shadow">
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

      <div className="mt-1 flex items-center justify-between">
        <p className="text-sm text-gray-500">{screen.location}</p>
        <button
          type="button"
          onClick={handleDelete}
          disabled={mutation.isPending}
          className="text-sm text-red-600 hover:underline disabled:opacity-50"
        >
          {mutation.isPending ? "Siliniyor..." : "Sil"}
        </button>
      </div>

      {mutation.isError && (
        <p className="mt-2 text-sm text-red-600">{mutation.error.message}</p>
      )}
    </div>
  );
}

export default ScreenCard;
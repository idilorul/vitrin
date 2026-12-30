import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadMedia } from "../api/media";

function UploadMediaForm() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: uploadMedia,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["media"] });
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const file = new FormData(form).get("file");
        if (file instanceof File) {
          mutation.mutate(file, { onSuccess: () => form.reset() });
        }
      }}
      className="mb-8 rounded-xl bg-white p-5 shadow"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="flex flex-1 flex-col gap-1 text-sm text-gray-700">
          Resim veya video
          <input
            type="file"
            name="file"
            required
            accept=".jpg,.jpeg,.png,.webp,.mp4,.webm"
            className="rounded-lg border border-gray-300 px-3 py-2"
          />
        </label>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {mutation.isPending ? "Yükleniyor..." : "Yükle"}
        </button>
      </div>

      {mutation.isSuccess && (
        <p className="mt-3 text-sm text-green-700">
          {mutation.data.fileName} yüklendi.
        </p>
      )}

      {mutation.isError && (
        <p className="mt-3 text-sm text-red-600">{mutation.error.message}</p>
      )}
    </form>
  );
}

export default UploadMediaForm;
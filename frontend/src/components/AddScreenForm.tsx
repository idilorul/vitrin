import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createScreen } from "../api/screens";

const inputClass =
  "rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none";

function AddScreenForm() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createScreen,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["screens"] });
      setName("");
      setLocation("");
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        mutation.mutate({ name: name.trim(), location: location.trim() });
      }}
      className="mb-8 rounded-xl bg-white p-5 shadow"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="flex flex-1 flex-col gap-1 text-sm text-gray-700">
          Ekran adı
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={100}
            className={inputClass}
          />
        </label>

        <label className="flex flex-1 flex-col gap-1 text-sm text-gray-700">
          Konum
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
            maxLength={100}
            className={inputClass}
          />
        </label>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {mutation.isPending ? "Ekleniyor..." : "Ekle"}
        </button>
      </div>

      {mutation.isError && (
        <p className="mt-3 text-sm text-red-600">{mutation.error.message}</p>
      )}
    </form>
  );
}

export default AddScreenForm;
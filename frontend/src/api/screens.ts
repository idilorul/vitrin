export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5224";

export type Screen = {
  id: number;
  name: string;
  location: string;
  isOnline: boolean;
  createdAt: string;
};

export async function getScreens(): Promise<Screen[]> {
  const res = await fetch(`${API_URL}/api/screens`);
  if (!res.ok) {
    throw new Error(`Ekranlar alınamadı (${res.status})`);
  }
  return res.json();
}

export type CreateScreenInput = {
  name: string;
  location: string;
};

export async function createScreen(input: CreateScreenInput): Promise<Screen> {
  const res = await fetch(`${API_URL}/api/screens`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    throw new Error(`Ekran eklenemedi (${res.status})`);
  }
  return res.json();
}

export async function deleteScreen(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/api/screens/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    throw new Error(`Ekran silinemedi (${res.status})`);
  }
}
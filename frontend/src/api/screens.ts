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
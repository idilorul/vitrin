import { API_URL } from "./screens";

export type Media = {
  id: number;
  fileName: string;
  contentType: string;
  url: string;
  size: number;
  uploadedAt: string;
};

export async function getMedia(): Promise<Media[]> {
  const res = await fetch(`${API_URL}/api/media`);
  if (!res.ok) {
    throw new Error(`Medya listesi alınamadı (${res.status})`);
  }
  return res.json();
}

export async function uploadMedia(file: File): Promise<Media> {
  const body = new FormData();
  body.append("file", file);

  const res = await fetch(`${API_URL}/api/media`, { method: "POST", body });
  if (!res.ok) {
    const message = res.status === 400 ? await res.text() : "";
    throw new Error(message || `Dosya yüklenemedi (${res.status})`);
  }
  return res.json();
}
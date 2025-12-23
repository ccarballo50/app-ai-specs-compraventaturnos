import type { User, Shift, Offer, OfferStatus } from "./types";


const API_URL = "http://localhost:3000";

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Error ${res.status}: ${text}`);
  }
  return res.json() as Promise<T>;
}

export async function fetchCurrentUser(): Promise<User> {
  const res = await fetch(`${API_URL}/users/me`);
  return handleResponse<User>(res);
}

export async function fetchShifts(month?: string): Promise<Shift[]> {
  const url = month
    ? `${API_URL}/shifts?month=${encodeURIComponent(month)}`
    : `${API_URL}/shifts`;
  const res = await fetch(url);
  return handleResponse<Shift[]>(res);
}

export async function fetchOffers(params?: {
  status?: OfferStatus;
  month?: string;
}): Promise<Offer[]> {
  const qs: string[] = [];
  if (params?.status) qs.push(`status=${encodeURIComponent(params.status)}`);
  if (params?.month) qs.push(`month=${encodeURIComponent(params.month)}`);

  const query = qs.length ? `?${qs.join("&")}` : "";
  const res = await fetch(`${API_URL}/offers${query}`);
  return handleResponse<Offer[]>(res);
}

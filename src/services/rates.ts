const API_URL = process.env.EXPO_PUBLIC_API_URL;

export async function pobierzKursy() {
  if (!API_URL) {
    throw new Error("Brak adresu serwera");
  }

  const response = await fetch(`${API_URL}/rates`);

  if (!response.ok) {
    throw new Error("Nie udało się pobrać kursów");
  }

  const data = await response.json();

  return {
    ...data,
    rates: data.rates.filter(
      (waluta: { code: string }) => waluta.code !== "XDR",
    ),
  };
}

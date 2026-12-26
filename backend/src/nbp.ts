export async function pobierzKursy() {
  const response = await fetch(
    "https://api.nbp.pl/api/exchangerates/tables/C/?format=json",
  );

  if (!response.ok) {
    throw new Error("Nie udało się pobrać kursów NBP");
  }

  const data = await response.json();
  return data[0];
}

// Zadanie 13 - pobieranie danych o pogodzie z API
async function getWeather(latitude, longitude, timezone = "Europe/Warsaw") {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m&timezone=${encodeURIComponent(timezone)}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Blad HTTP: ${response.status}`);
    }

    const data = await response.json();
    console.log(`Pogoda dla ${latitude}, ${longitude}`);
    console.log(`Temperatura: ${data.current.temperature_2m} ${data.current_units.temperature_2m}`);
    console.log(`Wiatr: ${data.current.wind_speed_10m} ${data.current_units.wind_speed_10m}`);

    return data;
  } catch (error) {
    console.log(`Nie udalo sie pobrac pogody: ${error.message}`);
    return null;
  }
}

void getWeather(50.29, 19.1);
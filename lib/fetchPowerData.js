export async function fetchPowerData(startTime, endTime, horizon) {
  const start = startTime.toISOString();
  const end = endTime.toISOString();

  const [actualRes, forecastRes] = await Promise.all([
    fetch(
      `/api/actuals?startTime=${encodeURIComponent(start)}&endTime=${encodeURIComponent(end)}`
    ),
    fetch(
      `/api/forecasts?startTime=${encodeURIComponent(start)}&endTime=${encodeURIComponent(end)}&horizon=${horizon}`
    ),
  ]);

  const actualResult = await actualRes.json();
  const forecastResult = await forecastRes.json();

  console.log("Actuals fetched:", actualResult?.length);
  console.log("Forecasts fetched:", forecastResult?.length);

  return {
    actualResult: Array.isArray(actualResult) ? actualResult : [],
    forecastResult: Array.isArray(forecastResult) ? forecastResult : [],
  };
}
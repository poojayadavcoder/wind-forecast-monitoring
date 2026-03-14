import axios from "axios";

const BMRS_API = "https://data.elexon.co.uk/bmrs/api/v1/datasets/WINDFOR/stream";
const HOUR_MS = 60 * 60 * 1000;

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const startTime = searchParams.get("startTime");
    const endTime = searchParams.get("endTime");
    const horizon = Number(searchParams.get("horizon") || 4);

    if (!startTime || !endTime) {
      return Response.json(
        { error: "startTime and endTime are required" },
        { status: 400 }
      );
    }

    const startMs = new Date(startTime).getTime();
    const endMs = new Date(endTime).getTime();

    // const queryStart = new Date(startMs - horizon * HOUR_MS).toISOString();
    // ✅ Fixed - go back further to get more forecast options
const queryStart = new Date(startMs - 48 * HOUR_MS).toISOString();
    const queryEnd = new Date(endMs).toISOString();

    // ✅ Build URL manually instead of using axios params
    const url = `${BMRS_API}?publishDateTimeFrom=${encodeURIComponent(queryStart)}&publishDateTimeTo=${encodeURIComponent(queryEnd)}`;

    console.log("Fetching URL:", url);

    const { data } = await axios.get(url);

    console.log("Raw records received:", data?.length);

    if (!Array.isArray(data) || data.length === 0) {
      console.warn("No forecast data returned");
      return Response.json([]);
    }

    // Log first record to see data shape
    console.log("Sample record:", JSON.stringify(data[0]));

    const groupedForecasts = new Map();

    for (const item of data) {
      if (!item.startTime || !item.publishTime || item.generation == null) continue;

      const targetTimeMs = new Date(item.startTime).getTime();
      const publishTimeMs = new Date(item.publishTime).getTime();

      if (targetTimeMs < startMs || targetTimeMs > endMs) continue;

      const maxAllowedPublishTime = targetTimeMs - horizon * HOUR_MS;
      if (publishTimeMs > maxAllowedPublishTime) continue;

      const existing = groupedForecasts.get(item.startTime);
      if (!existing || publishTimeMs > new Date(existing.publishTime).getTime()) {
        groupedForecasts.set(item.startTime, item);
      }
    }

    const result = Array.from(groupedForecasts.values()).sort(
      (a, b) => new Date(a.startTime) - new Date(b.startTime)
    );

    console.log(`✅ Forecasts after filtering: ${result.length}`);
    return Response.json(result);

  } catch (error) {
    console.error("Forecast Error:", error.message);
    return Response.json({ error: "Failed to fetch forecasts" }, { status: 500 });
  }
}



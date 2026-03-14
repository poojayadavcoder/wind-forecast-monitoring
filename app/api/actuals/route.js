import axios from "axios";

const BMRS_API = "https://data.elexon.co.uk/bmrs/api/v1/datasets/FUELHH/stream";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const startTime = searchParams.get("startTime");
    const endTime = searchParams.get("endTime");

    if (!startTime || !endTime) {
      return Response.json(
        { error: "startTime and endTime are required" },
        { status: 400 }
      );
    }

    const startMs = new Date(startTime).getTime();
    const endMs = new Date(endTime).getTime();

    const url = `${BMRS_API}?publishDateTimeFrom=${encodeURIComponent(startTime)}&publishDateTimeTo=${encodeURIComponent(endTime)}&fuelType=WIND`;

    console.log("Fetching actuals URL:", url);

    const { data } = await axios.get(url);

    console.log("Raw records received:", data?.length);
    if (data?.length > 0) {
      console.log("Sample record:", JSON.stringify(data[0]));
    }

    if (!Array.isArray(data) || data.length === 0) {
      return Response.json([]);
    }

    const filtered = data
      .filter(item => {
        if (item.fuelType !== "WIND") return false;
        const t = new Date(item.startTime).getTime();
        return t >= startMs && t <= endMs;
      })
      .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

    console.log(`✅ Final actuals: ${filtered.length} records`);
    return Response.json(filtered);

  } catch (error) {
    console.error("Actuals Error:", error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export function mergePowerData(actuals, forecasts) {
  const mergedDataMap = new Map();
  
  // Add all actuals to the map
  if (Array.isArray(actuals)) {
    for (const item of actuals) {
      const time = new Date(item.startTime).getTime();
      mergedDataMap.set(time, {
        time,
        actual: item.generation ?? null,
        forecast: null
      });
    }
  }
  
  // Add all forecasts to the map (updating existing or creating new)
  if (Array.isArray(forecasts)) {
    for (const item of forecasts) {
      const time = new Date(item.startTime).getTime();
      const existing = mergedDataMap.get(time) || { time, actual: null };
      existing.forecast = item.generation ?? null;
      mergedDataMap.set(time, existing);
    }
  }
  
  // Convert map to array and sort by time
  const merged = Array.from(mergedDataMap.values()).sort((a, b) => a.time - b.time);
  
  const matchedCount = merged.filter((d) => d.forecast !== null && d.actual !== null).length;
  console.log(`Merged: ${merged.length} total unique timestamps, ${matchedCount} overlapping`);
  
  return merged;
}
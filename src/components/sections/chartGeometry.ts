export interface LineChartEntry {
  label: string;
  value: number;
}

export function getLineChartGeometry<T extends LineChartEntry>(
  entries: T[],
  width: number,
  height: number,
  paddingX: number,
  paddingY: number,
  maxValue: number,
  minValue = 0,
) {
  const points = entries.map((entry, index) => {
    const x =
      paddingX +
      (index / (entries.length - 1)) * (width - paddingX * 2);
    const y =
      height -
      paddingY -
      ((entry.value - minValue) / (maxValue - minValue)) *
        (height - paddingY * 2);
    return { x, y, ...entry };
  });

  const path = points.reduce((result, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`;
    const previous = points[index - 1];
    const controlX = (previous.x + point.x) / 2;
    return `${result} C ${controlX} ${previous.y}, ${controlX} ${point.y}, ${point.x} ${point.y}`;
  }, "");

  return { points, path };
}

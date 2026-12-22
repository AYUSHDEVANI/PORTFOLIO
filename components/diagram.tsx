export function Diagram({ index }: { index: number }) {
  if (index === 0) {
    const points = Array.from({ length: 48 }, (_, k) => {
      const a = (k * Math.PI) / 24,
        r = k % 4 < 2 ? 68 : 54;
      return [
        Math.round(r * Math.cos(a) * 100) / 100,
        Math.round(r * Math.sin(a) * 100) / 100,
      ];
    }).join(" ");
    return (
      <>
        {Array.from({ length: 10 }, (_, i) => {
          const z = 18 - 2 * i;
          return (
            <g
              key={i}
              transform={
                "translate(" +
                (94 + z * 0.67) +
                " " +
                (128 - z) +
                ") skewY(-15) scale(.87 1)"
              }
              opacity={z ? 0.34 : 1}
            >
              <polygon points={points} />
              <circle r="24" />
              <circle r="42" />
            </g>
          );
        })}
      </>
    );
  }
  if (index === 1)
    return (
      <>
        {Array.from({ length: 36 }, (_, i) => {
          const size =
            5 + Math.abs(Math.sin(i * 0.32) * Math.cos(i * 0.14)) * 56;
          return (
            <rect
              key={i}
              x={29 + i * 4}
              y={120 - size}
              width="1.6"
              height={size * 2}
              rx=".8"
              fill="#8cf7ff"
            />
          );
        })}
      </>
    );
  if (index === 2)
    return (
      <>
        {Array.from({ length: 8 }, (_, z) => (
          <path
            key={z}
            transform={"translate(" + z + " " + -z + ")"}
            opacity={z === 7 ? 1 : 0.3}
            d="M46 76h93q18 0 18 18v52q0 18-18 18H87l-36 24v-24q-21 0-21-18V94q0-18 16-18Z"
          />
        ))}
        {[70, 100, 130].map((x) => (
          <circle key={x} cx={x} cy="113" r="6" />
        ))}
      </>
    );
  return (
    <>
      {Array.from({ length: 36 }, (_, k) => {
        const x = 43 * Math.cos(k * 0.25),
          y = 48 + 4 * k;
        return (
          <g key={k}>
            <line x1={100 + x} y1={y} x2={100 - x} y2={y} />
            <circle cx={100 + x} cy={y} r="2.2" />
            <circle cx={100 - x} cy={y} r="2.2" />
          </g>
        );
      })}
    </>
  );
}

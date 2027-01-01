import React from "react";

const monthFormat = new Intl.DateTimeFormat("en", {
  month: "short",
  timeZone: "UTC",
});

const ContributionSvgGrid = ({ data }) => {
  const width = data.length * 14 + 34;
  const months = [];
  let previousMonth;
  data.forEach((week, index) => {
    week.contributionDays.forEach((day) => {
      const date = new Date(`${day.date}T00:00:00Z`);
      const month = date.getUTCMonth();
      if (month !== previousMonth) {
        months.push({ label: monthFormat.format(date), x: index * 14 + 32 });
        previousMonth = month;
      }
    });
  });
  const visibleMonths = months.filter(
    (month, index) =>
      index === months.length - 1 || months[index + 1].x - month.x >= 28,
  );

  const getDataLevel = (count) => {
    if (!count) return "0";
    if (count <= 4) return "1";
    if (count <= 9) return "2";
    if (count <= 13) return "3";
    return "4";
  };

  return (
    <svg
      width={width}
      height="120"
      viewBox={`0 0 ${width} 120`}
      className="js-calendar-graph-svg"
      role="img"
      aria-label="Daily GitHub contributions"
    >
      {visibleMonths.map(({ label, x }, index) => (
        <text
          key={index}
          x={Math.min(x, width - 24)}
          y="12"
          className="contribution-calendar-label"
        >
          {label}
        </text>
      ))}
      {["Mon", "Wed", "Fri"].map((label, index) => (
        <text
          key={label}
          x="0"
          y={40 + index * 26}
          dominantBaseline="middle"
          className="contribution-calendar-label"
        >
          {label}
        </text>
      ))}
      {data.map((week, index) => (
        <g
          key={week.contributionDays[0].date}
          transform={`translate(${index * 14 + 32}, 22)`}
        >
          {week.contributionDays.map((day) => (
            <rect
              key={day.date}
              width="10"
              height="10"
              y={day.weekday * 13}
              rx="2"
              ry="2"
              className="contribution-calendar-day"
              data-count={day.contributionCount}
              data-date={day.date}
              data-level={getDataLevel(day.contributionCount)}
              role="img"
              aria-label={`${day.contributionCount} contributions on ${day.date}`}
            ></rect>
          ))}
        </g>
      ))}
    </svg>
  );
};

export default ContributionSvgGrid;

import React from "react";

const ContributionYears = ({ year, selected, onSelect }) => {
  return (
    <>
      <li>
        <button
          type="button"
          className="year-listing"
          aria-pressed={selected}
          aria-controls="contribution-calendar"
          onClick={() => onSelect(year)}
        >
          {year}
        </button>
      </li>
    </>
  );
};

export default ContributionYears;

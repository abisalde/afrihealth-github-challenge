import React, { useState } from "react";
import { useStaticQuery, graphql } from "gatsby";

// Import Components
import ContributionYears from "../Shared/contributionYears";
import ContributionSvgGrid from "../Shared/contributionSvgGrid";

import "./contribution.css";

const periodFormat = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const Contributions = () => {
  const contributionData = useStaticQuery(graphql`
    query contributionQuery {
      allGithubData {
        nodes {
          data {
            user {
              contributionsCollection {
                startedAt
                endedAt
                contributionCalendar {
                  totalContributions
                  weeks {
                    contributionDays {
                      contributionCount
                      date
                      weekday
                    }
                  }
                }
              }
            }
          }
        }
      }
      allContributionYear(sort: { year: DESC }) {
        nodes {
          year
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
              weekday
            }
          }
        }
      }
    }
  `);

  const calendars = contributionData.allContributionYear.nodes;
  const recent =
    contributionData.allGithubData.nodes[0].data.user.contributionsCollection;
  const currentYear = new Date(recent.endedAt).getUTCFullYear();
  const [selectedYear, setSelectedYear] = useState(null);
  const calendar =
    selectedYear === null
      ? recent.contributionCalendar
      : calendars.find(({ year }) => year === selectedYear);
  const period =
    selectedYear === null
      ? `from ${periodFormat.format(new Date(recent.startedAt))} to ${periodFormat.format(new Date(recent.endedAt))}`
      : `in ${selectedYear}`;
  const graphData = calendar.weeks;
  const yearlyContribution = calendars.map(({ year }) => year);
  const totalContributionYear = calendar.totalContributions;

  return (
    <>
      <div className="contribution-container">
        <div className="contribution-content">
          <div className="responsive-contribution-content">
            <div className="contribution-grid-container">
              <div className="contribution-grid-item">
                <h3 className="pinned-heading" aria-live="polite">
                  {totalContributionYear} <span>contributions {period}</span>
                </h3>
                <div
                  className="contribution-grid-item-container"
                  id="contribution-calendar"
                >
                  <div className="grid-item-graph">
                    <div
                      className="contribution-graph-scroll"
                      role="region"
                      aria-label={`Contribution calendar ${period}`}
                      tabIndex={0}
                    >
                      <ContributionSvgGrid data={graphData} />
                    </div>
                    <div className="grid-item-footer">
                      <div className="footer-item-1">
                        <a href="https://docs.github.com/en/account-and-profile/how-tos/contribution-settings/troubleshooting-missing-contributions">
                          How contributions are counted
                        </a>
                      </div>
                      <div className="footer-item-2">
                        Less{" "}
                        <svg width="10" height="10" className="graph-item-svg">
                          <rect
                            width="10"
                            height="10"
                            className="contribution-calendar-day"
                            rx="2"
                            ry="2"
                            data-level="0"
                          ></rect>
                        </svg>{" "}
                        <svg width="10" height="10" className="graph-item-svg">
                          <rect
                            width="10"
                            height="10"
                            className="contribution-calendar-day"
                            rx="2"
                            ry="2"
                            data-level="1"
                          ></rect>
                        </svg>{" "}
                        <svg width="10" height="10" className="graph-item-svg">
                          <rect
                            width="10"
                            height="10"
                            className="contribution-calendar-day"
                            rx="2"
                            ry="2"
                            data-level="2"
                          ></rect>
                        </svg>{" "}
                        <svg width="10" height="10" className="graph-item-svg">
                          <rect
                            width="10"
                            height="10"
                            className="contribution-calendar-day"
                            rx="2"
                            ry="2"
                            data-level="3"
                          ></rect>
                        </svg>{" "}
                        <svg width="10" height="10" className="graph-item-svg">
                          <rect
                            width="10"
                            height="10"
                            className="contribution-calendar-day"
                            rx="2"
                            ry="2"
                            data-level="4"
                          ></rect>
                        </svg>{" "}
                        More
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="year-list-container">
            <div className="year-list-block">
              <div className="year-list-item">
                <ol aria-label="Contribution years">
                  {yearlyContribution &&
                    yearlyContribution.map((year) => (
                      <ContributionYears
                        key={year}
                        year={year}
                        selected={year === (selectedYear ?? currentYear)}
                        onSelect={setSelectedYear}
                      />
                    ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contributions;

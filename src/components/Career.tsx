import "./styles/Career.css";

const experience = [
  {
    role: "Assistant Officer",
    company: "Tata Power-DDL",
    period: "Jun 2015 - Apr 2022",
    summary:
      "Started in meter testing and later moved into smart meter and utility application validation, covering data integrity, UI checks, issue tracking, and operational workflow testing.",
  },
  {
    role: "Quality Assurance Engineer",
    company: "RedDoorz",
    period: "Jun 2022 - May 2023",
    summary:
      "Built Java, Selenium, TestNG, and BDD automation with Jenkins CI while validating finance and platform workflows through SQL, SAP HANA, MySQL, and Postman checks.",
  },
  {
    role: "Automation Engineer",
    company: "Shiprocket",
    period: "Jun 2023 - Feb 2024",
    summary:
      "Delivered automation and release quality coverage for logistics and e-commerce flows using Postman API, Selenium, Mocha, Chai, Jenkins, and ELK-based debugging.",
  },
  {
    role: "Senior Automation Engineer",
    company: "fleetx.io",
    period: "Feb 2024 - Nov 2024",
    summary:
      "Independently owned ERP, FMS, and TMS automation with Playwright, API validation, database checks, dashboards, Docker, Jenkins, and MongoDB-backed execution.",
  },
  {
    role: "SDET II",
    company: "HighLevel",
    period: "Nov 2024 - Dec 2025",
    summary:
      "Designed Playwright UI and API automation in TypeScript, integrated CI quality gates, and used Firebase, GCP, MongoDB, and ELK to debug production-like issues.",
  },
  {
    role: "Software Development Engineer in Test 3",
    company: "Quarks · Client: Autodesk",
    period: "Dec 2025 - Present",
    summary:
      "Leading enterprise QA automation initiatives with Playwright, Cypress, TypeScript, CI orchestration, and MCP-assisted workflows for faster and more reliable releases.",
  },
];

const Career = () => {
  return (
    <section className="career-section section-container">
      <div className="career-container">
        <p className="career-kicker">Experience Timeline</p>
        <h2>
          Building quality systems across products, <span>platforms, and releases.</span>
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {experience.map((item, index) => (
            <article className="career-info-box" key={`${item.company}-${item.period}`}>
              <div className="career-info-in">
                <div className="career-role">
                  <span className="career-count">0{index + 1}</span>
                  <div>
                    <h4>{item.role}</h4>
                    <h5>{item.company}</h5>
                  </div>
                </div>
                <p className="career-period">{item.period}</p>
              </div>
              <p className="career-summary">{item.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Career;

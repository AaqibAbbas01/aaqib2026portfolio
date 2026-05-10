import type { CSSProperties } from "react";
import "./styles/Work.css";

const projects = [
  {
    name: "Autodesk Automation Platform",
    company: "Autodesk",
    mark: "AD",
    descriptor: "Client delivery · enterprise design ecosystem",
    ribbon: "Playwright + Cypress lane",
    signals: ["UI regression", "API contracts", "AI workflows"],
    category: "Enterprise QA",
    summary:
      "Built reusable QA architecture for enterprise product teams with resilient UI, API, and CI coverage.",
    impact:
      "Accelerated regression design with AI-assisted workflows and stronger release confidence across complex flows.",
    tools: ["Playwright", "Cypress", "TypeScript", "CI/CD", "MCP Servers"],
    accent: "#8aa3ff",
  },
  {
    name: "Custom Objects Automation",
    company: "HighLevel",
    mark: "HL",
    descriptor: "Custom Objects program · SaaS workflow coverage",
    ribbon: "Smoke to production-like validation",
    signals: ["Postman suites", "Cloud debug", "Release gates"],
    category: "SaaS QA · HighLevel",
    summary:
      "Designed UI and API automation for custom object workflows with cloud-backed debugging and strong delivery gates.",
    impact:
      "Reduced release risk by combining smoke, sanity, regression, and production-like validation in one pipeline.",
    tools: ["Playwright", "Postman", "Jenkins", "GitHub Actions", "GCP"],
    accent: "#77d9c4",
  },
  {
    name: "Fleetx Complete Automation",
    company: "fleetx",
    mark: "FX",
    descriptor: "ERP · FMS · TMS logistics control plane",
    ribbon: "Dashboards + Docker execution",
    signals: ["Database checks", "Cloud runs", "Reusable patterns"],
    category: "Logistics QA",
    summary:
      "Owned ERP, FMS, and TMS automation end to end across UI, API, database, and cloud execution layers.",
    impact:
      "Created a reliable logistics QA platform with dashboard reporting, Docker execution, and reusable test patterns.",
    tools: ["Playwright", "JavaScript", "Docker", "MongoDB", "GitLab"],
    accent: "#f4a261",
  },
  {
    name: "Appium MCP Server",
    company: "Appium",
    mark: "AM",
    descriptor: "Mobile automation orchestration for AI agents",
    ribbon: "Android + iOS workflow validation",
    signals: ["Device flows", "MCP tools", "AI debugging"],
    category: "Mobile Automation",
    summary:
      "Extended mobile QA with Appium-driven automation and MCP-based tooling for agent-assisted workflows.",
    impact:
      "Improved debugging and execution orchestration for Android and iOS user journeys with AI support.",
    tools: ["Appium", "MCP", "AI Agents", "Mobile QA"],
    accent: "#ff7ab6",
  },
  {
    name: "RedDoorz Finance Automation",
    company: "RedDoorz",
    mark: "RD",
    descriptor: "Finance and partner systems in hospitality ops",
    ribbon: "BDD coverage + database validation",
    signals: ["SAP HANA", "SQL checks", "Partner flows"],
    category: "Hospitality QA",
    summary:
      "Delivered finance and partner workflow coverage across web, API, mobile, and database-heavy scenarios.",
    impact:
      "Strengthened data trust with SQL-backed validations for high-risk partner and finance operations.",
    tools: ["Java", "Selenium", "TestNG", "Cucumber", "SAP HANA"],
    accent: "#ffd166",
  },
  {
    name: "Shiprocket QA Suite",
    company: "Shiprocket",
    mark: "SR",
    descriptor: "E-commerce shipping workflows and release support",
    ribbon: "API-first delivery readiness",
    signals: ["Postman", "Mocha + Chai", "ELK tracing"],
    category: "E-commerce QA",
    summary:
      "Supported large logistics and e-commerce releases through API-first validation, UI checks, and log-driven debugging.",
    impact:
      "Improved release readiness with Jenkins execution, ELK investigation, and repeatable regression evidence.",
    tools: ["Postman", "Selenium", "Mocha", "Chai", "ELK Stack"],
    accent: "#b8a1ff",
  },
];

const Work = () => {
  return (
    <section className="work-section" id="work">
      <div className="work-container section-container">
        <div className="work-heading">
          <p className="work-kicker">Selected Platforms</p>
          <h2>
            Shipping quality at scale, <span>not just test cases.</span>
          </h2>
          <p className="work-intro">
            Portfolio highlights across enterprise, SaaS, logistics,
            hospitality, and mobile products where the focus was reliability,
            observability, and faster releases.
          </p>
        </div>
        <div className="work-grid">
          {projects.map((project, index) => (
            <article
              className="work-card"
              key={project.name}
              style={{ "--card-accent": project.accent } as CSSProperties}
            >
              <div className="work-card-shell">
                <div className="work-card-header">
                  <span className="work-index">0{index + 1}</span>
                  <span className="work-category">{project.category}</span>
                </div>
                <h3>{project.name}</h3>
                <p className="work-summary">{project.summary}</p>
                <p className="work-impact">{project.impact}</p>
                <div className="work-tags">
                  {project.tools.map((tool) => (
                    <span className="work-tag" key={tool}>
                      {tool}
                    </span>
                  ))}
                </div>
                <div className="work-card-art" aria-hidden="true">
                  <div className="work-card-aura"></div>
                  <div className="work-card-grid"></div>
                  <div className="work-card-watermark">{project.mark}</div>
                  <div className="work-brand-lockup">
                    <div className="work-brand-mark">{project.mark}</div>
                    <div className="work-brand-copy">
                      <span className="work-brand-name">{project.company}</span>
                      <span className="work-brand-caption">
                        {project.descriptor}
                      </span>
                    </div>
                  </div>
                  <div className="work-brand-ribbon">{project.ribbon}</div>
                  <div className="work-signal-stack">
                    {project.signals.map((signal) => (
                      <span className="work-signal" key={signal}>
                        {signal}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;

import "./styles/About.css";

const highlights = [
  { value: "11", label: "Years overall experience" },
  { value: "7", label: "Years relevant to QA" },
  { value: "5", label: "Years in automation" },
  { value: "3", label: "Frameworks built from scratch" },
  { value: "CI/CD", label: "Pipeline setup and quality gates" },
];

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Senior SDET with 11 years of overall experience, including 7 years
          relevant to QA and 5 years focused on automation. Builds scalable
          web, API, mobile, and database testing solutions with Playwright,
          Cypress, TypeScript, Jenkins, and AI-assisted workflows. Built 3
          automation frameworks from scratch and set up CI/CD pipelines and
          quality gates across SaaS, logistics, hospitality, e-commerce, and
          enterprise platforms.
        </p>
        <div className="about-highlights">
          {highlights.map((highlight) => (
            <div className="about-highlight" key={highlight.label}>
              <span className="about-highlight-value">{highlight.value}</span>
              <span className="about-highlight-label">{highlight.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;

import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Senior SDET | QA Architecture</h2>
            <h1>
              Aaqib
              <br />
              <span>Abbas</span>
            </h1>
            <p className="landing-summary">
              Building release confidence through automation architecture,
              CI/CD setup, and AI-assisted testing across enterprise, SaaS,
              logistics, hospitality, and mobile platforms.
            </p>
            <div className="landing-credentials">
              <div className="landing-credential">
                <strong>11</strong>
                <span>Years overall</span>
              </div>
              <div className="landing-credential">
                <strong>7</strong>
                <span>Years in QA</span>
              </div>
              <div className="landing-credential">
                <strong>5</strong>
                <span>Years in automation</span>
              </div>
            </div>
            <div className="landing-actions">
              <a
                href="/resume.html"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                View Resume
              </a>
              <a
                href="#work"
                className="landing-action-secondary"
                data-cursor="disable"
              >
                Selected Work
              </a>
            </div>
          </div>
          <div className="landing-info">
            <div className="landing-panel">
              <p className="landing-panel-kicker">Current focus</p>
              <h3>Shipping</h3>
              <h2 className="landing-info-h2">
                <div className="landing-h2-1">Automation</div>
              </h2>
              <h2>
                <div className="landing-h2-info">Confidence</div>
              </h2>
              <p className="landing-panel-copy">
                Currently leading enterprise QA delivery for Autodesk using
                Playwright, Cypress, TypeScript, API validation, and
                MCP-assisted workflows.
              </p>
              <div className="landing-panel-list">
                <div className="landing-panel-item">
                  <span>3</span>
                  <p>frameworks built from scratch</p>
                </div>
                <div className="landing-panel-item">
                  <span>CI/CD</span>
                  <p>pipelines and quality gates</p>
                </div>
                <div className="landing-panel-item">
                  <span>AI</span>
                  <p>agents for faster test design</p>
                </div>
              </div>
              <div className="landing-panel-tags">
                <span>Playwright</span>
                <span>Cypress</span>
                <span>TypeScript</span>
                <span>Jenkins</span>
                <span>MCP</span>
              </div>
            </div>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;

// AimsObjectives.js
import React from "react";
import "./AimsObjectives.css";

export default function AimsObjectives() {
  return (
    <div className="aims-page">
      <div className="aims-card">
        <h1 className="aims-title">Aims & Objectives</h1>

        <p className="aims-intro">
          The school believes in the{" "}
          <span className="accent">worth and uniqueness of every child</span>. We
          help the young minds widen their horizons to learn and think for
          themselves. We strive to inculcate in them certain{" "}
          <span className="accent">moral, social and intellectual values</span>{" "}
          through proper guidance and quality education.
        </p>

        <h2 className="aims-sub">
          The overall objectives of the school are to develop the following
          qualities in its students:
        </h2>

        <ol className="aims-list">
          <li>
            <span className="accent">Self-respect</span> and respect for the
            rights of others
          </li>
          <li>
            <span className="accent">Honesty, sincerity, generosity</span> and
            tolerance
          </li>
          <li>
            <span className="accent">Courage</span> to face reality, optimism
            and dignity of labour
          </li>
          <li>
            A deep sense of commitment to{" "}
            <span className="accent">justice and equality</span>
          </li>
          <li>
            Quest for knowledge through observation, exploration, analysis and
            evaluation
          </li>
        </ol>

        <p className="aims-outro">
          To meet these objectives, a proper environment is created in which the
          young minds develop their personal and social virtues through
          discipline and loving guidance.
        </p>
      </div>
    </div>
  );
}

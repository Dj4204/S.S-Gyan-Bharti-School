// DirectorsDesk.js
import React from "react";
import "./DirectorsDesk.css";
import directorImg from "../../assets/director.jpg"; // 👈 director image

export default function DirectorsDesk() {
  return (
    <div className="director-page">
      <div className="director-card">
        {/* Director Image */}
        <div className="director-img-wrapper">
          <img src={directorImg} alt="Director" className="director-img" />
        </div>

        {/* Title */}
        <h1 className="director-title">From the Director's Desk</h1>

        {/* Message */}
        <p className="director-intro">
          Dear Parents,
        </p>
        <p className="director-text">
          Our aim is to provide{" "}
          <span className="accent">total solutions to students under one roof</span>.
          It is a place where the social, emotional, academic & spiritual needs
          of its students are satisfied with utmost care. Since its inception, 
          on the whole it promises to be{" "}
          <span className="accent">a complete school for your child</span>.
        </p>

        <p className="director-text">
          This objective can be best realized under the condition of{" "}
          <span className="accent">the teachers adopting the role of Guru like Dronacharya</span>, 
          the student adopting the role of{" "}
          <span className="accent">Shishya like Arjuna</span>, and the parent adopting the role of{" "}
          <span className="accent">mentor like Bhishma</span>. Apart from following the prescribed 
          curriculum and conducting extra/co-curricular activities,{" "}
          <span className="accent">S.S. Gyan Bharti Benipatti (Madhubani)</span> 
          envisions imbibing the ageless values of Indian culture in the global context.
        </p>

        <p className="director-text">
          The virtues of self-discipline, self-restraint, and self-development, 
          which are the quintessence of Indian culture and Dharma, are as relevant 
          today as they were at their first teaching during the Vedic period.
        </p>

        {/* Signature */}
        <div className="director-signature">
          <p>Sincerely,</p>
          <p className="director-name">Amresh Mishra</p>
          <p className="director-qual">M.Sc, B.Ed, M.D(Edn)</p>
          <p className="director-role">(Director)</p>
        </div>
      </div>
    </div>
  );
}

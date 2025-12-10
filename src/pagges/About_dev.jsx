import React from "react";
import "./About_dev.css";

export default function About_dev() {
  return (
    <div className="aboutdev-page">
      <div className="aboutdev-card">
        <img
          src="src/assets/picture seyi.png"
          alt="Developer"
          className="dev-image"
        />

        <h2>About the Developer</h2>
        <p>
        My name is Ajayi Oluwaseyi Isaac, and I am currently a student of the National Open University of Nigeria (NOUN).
        I am the creator of this Event Planner App, a project inspired by my passion for technology and solving real-life problems with simple,
         accessible tools
        </p>

        <p>
          I enjoy building clean, user-friendly applications that make everyday 
          tasks easier and more organized. Over time, I have developed a strong 
          interest in frontend development, user experience, and creating digital
          solutions that help people stay productive and in control of their schedule
        </p>
        <p>
        This project reflects my commitment to continuous learning, creativity, and personal 
        growth in the world of software development. I aim to build more impactful applications 
        in the future and keep improving my skills as I advance in my career.  
        </p>

        <p className="signature">— The Developer</p>
      </div>
    </div>
  );
}

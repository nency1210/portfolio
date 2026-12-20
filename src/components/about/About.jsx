import React from "react";
import "./about.css";
import profile_picture from "../../assets/profile3.jpg";
import { FaAward } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import { VscFolderLibrary } from "react-icons/vsc";

const About = () => {
  return (
    <section id="about">
      <h5>Get To Know</h5>
      <h2>About Me</h2>
      <div className="container about__container">
        <div className="about__me">
          <div className="about__me-image">
            <img src={profile_picture} alt="About Nency image" />
          </div>
        </div>
        <div className="about__content">
          <div className="about__cards">
            <article className="about__card">
              <FaAward className="about__icon" />
              <h5>Experience</h5>
              <small>
                2 Years + Software Developer Experience
              </small>
            </article>
            <article className="about__card">
              <FiUsers className="about__icon" />
              <h5>Education</h5>
              <small>
              Masters in Applied Computing, B.Sc. Information and Technology
              </small>
            </article>
            <article className="about__card">
              <VscFolderLibrary className="about__icon" />
              <h5>Projects</h5>
              <small>
                5+ Completed
                <br />
                and Counting
              </small>
            </article>
          </div>
          <div>
          <p>
          Hey, I'm Nencyben Patel, a tech enthusiast with a knack for problem-solving. 
          Master of Applied Computing graduate from the University of Windsor with approximately 2+ years of combined professional and co-op experience in software development and web application development. Hands-on experience contributing to front-end and back-end development using React.js, JavaScript, Python, Django and Node.js, along with RESTful API integration and relational database management.</p>

<p>Familiar with object-oriented programming, responsive web development, application testing, debugging, Git and software development life cycle (SDLC). Additionally brings Canadian professional experience in team leadership, operational management, problem-solving and quality-focused environments.</p>

<p>Seeking opportunities in Software Development, React Development, Python Development or IT-related roles, with a strong interest in refreshing technical skills, expanding practical knowledge and growing within the technology industry.</p>
          
          <p>
          Beyond coding, I'm passionate about collaborative projects. 
          My ventures include Uwin Connect, a platform fostering student communication, and Gro Sense, a sustainable Grocery Management System. 
          Let's connect and explore the endless possibilities of tech together!
</p></div>
          <a href="#contact" className="btn btn-primary">
            Let's Talk
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;

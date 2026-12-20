import React from "react";
import "./experience.css";

const Experience = () => {
  return (
    <section id="work-experience">
      <h2>Work Experience</h2>

      {/* Full Stack Developer at Semper8 */}
      <div className="work-experience__item">
        <div className="work-experience__pointer"></div>
        <h3>Junior Program Developer – Co-op</h3>
        <h4>Semper8, Toronto, ON</h4>
        <p>May 2023 - July 2024</p>
        <ul>
          <li>• Contributed to the development and maintenance of web application features using Python and the Django framework.</li>
<li>• Assisted with front-end development using HTML5, CSS3, JavaScript and React.js.</li>
<li>• Worked with Django ORM and PostgreSQL to support database operations and application data management.</li>
<li>• Assisted in developing and integrating RESTful APIs using Django REST Framework and Flask.</li>
<li>• Participated in application testing, debugging and troubleshooting to identify and resolve software issues.</li>
<li>• Used Git for source code version control and Jira for task tracking and development coordination.</li>
<li>• Collaborated with development team members to implement application enhancements, maintain existing features and address technical requirements.</li>

        </ul>
      </div>

      {/* Software Developer at Triveni Global Software Services LLP */}
      <div className="work-experience__item">
        <div className="work-experience__pointer"></div>
        <h3>Software Engineer – React Developer</h3>
        <h4>Triveni Global Software Services LLP, India</h4>
        <p>Aug 2021 – Mar 2022</p>
        <ul>
          <li>• Developed and maintained responsive front-end components using React.js, JavaScript, HTML5 and CSS3.</li>
<li>• Translated client requirements and business specifications into functional user interface components and interactive web application features.</li>
<li>• Integrated Node.js-based RESTful APIs with React applications to retrieve, process and display dynamic application data.</li>
<li>• Implemented API communication using HTTP requests and JSON data structures to facilitate interaction between front-end and back-end services.</li>
<li>• Integrated application interfaces with databases to support data retrieval, submission and updates.</li>
<li>• Developed reusable React components and assisted with front-end functionality, UI enhancements and application maintenance.</li>
<li>• Participated in software testing, debugging and troubleshooting to identify functional issues and resolve application defects.</li>
<li>• Collaborated with developers and team members to implement client-specific requirements and deliver application enhancements.</li>
<li>• Supported cross-browser compatibility, interface consistency and application responsiveness through testing and refinement.</li>
<li>• Used collaborative software development practices and version control to support code maintenance and project coordination.</li>
        </ul>
      </div>
    </section>
  );
};

export default Experience;

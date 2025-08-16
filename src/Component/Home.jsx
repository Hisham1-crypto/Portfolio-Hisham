import React from "react";
import "./Home.css"
import { Container } from "react-bootstrap";
import HashLinkComponent from "./HashLinkComponent";
import {
  MDBFooter,
  MDBContainer,
  MDBIcon,
  MDBInput,
  MDBCol,
  MDBRow,
  MDBBtn
} from 'mdb-react-ui-kit';
import SecondDiv from "./SecondDiv";
import ContactUs from "./ContactUs";
const Home = () => {
  return (
        <div >
    <section className="firstsec">
<h1 className="MyName"  >Hisham Hani</h1>
  <p>Front-end Developer</p>
    <HashLinkComponent />

    </section>


<section className="secSection"  id="aboutme" >
<Container><h1>About Me.</h1></Container>
<p>My name is Hisham Hani egyptian student in science faculty in mansoura university. 
  One of the best universities in the world.
  I studies physics & chemistry majour.
  I am in my way to be fullStack web developer.
   </p>

</section>



<section className="secSection skills-section" id="skills">
  <h1 className="section-title">My Skills</h1>
  <div className="skills-container">
    <div className="skill-card">React</div>
    <div className="skill-card">CSS</div>
    <div className="skill-card">HTML</div>
    <div className="skill-card">JavaScript</div>
    <div className="skill-card">Bootstrap</div>
    <div className="skill-card weak-skill">C++ (Basics)</div>
  </div>
</section>

<section id="project" className="projects-section">
  <h1 className="section-title">My Projects</h1>
  <div className="projects-container">
    <div className="project-card">
      <h3>Simple Perfume Store</h3>
      <p>Simple Perfume Store</p>
      <a href="https://github.com/Hisham1-crypto/-Simple-Perfume-Store" target="_blank" rel="noopener noreferrer">View Project</a>
    </div>

    <div className="project-card">
      <h3>Facebook Clone</h3>
      <p>Facebook Clone</p>
      <a href="https://github.com/Hisham1-crypto/Facebook-clone" target="_blank" rel="noopener noreferrer">View Project</a>
    </div>

    <div className="project-card">
      <h3>RealState Page</h3>
      <p>RealState Page</p>
      <a href="https://github.com/Hisham1-crypto/RealState-Page12" target="_blank" rel="noopener noreferrer">View Project</a>
    </div>
  </div>
</section>

<section id="contact">
<ContactUs/>
</section>




        </div>
  );
};

export default Home;

import React from "react";
import { HashLink } from "react-router-hash-link";
import Container from "react-bootstrap/Container";
import "./Home.css";

const HashLinkComponent = () => {
  return (
    <Container className="hash-links-container">
      <HashLink smooth to="/#aboutme">About Me</HashLink><span>•</span>
      <HashLink smooth to="/#skills">Skills</HashLink> <span>•</span>
      <HashLink smooth to="/#projects">Projects</HashLink> <span>•</span>
      <HashLink smooth to="/#contact">Contact</HashLink>
    </Container>
  );
};

export default HashLinkComponent;

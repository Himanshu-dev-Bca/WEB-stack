import React from "react";
import { BrowserRouter } from "react-router-dom";
import { HashLink as Link } from "react-router-hash-link";

export default function OnePage1() {
  return (
    <BrowserRouter>
      <div className="container">

        {/* NAVIGATION MENU */}
        <ol>
          <li>
            <Link smooth to="#section1">First Section</Link>
          </li>
          <li>
            <Link smooth to="#section2">Second Section</Link>
          </li>
          <li>
            <Link smooth to="#section3">Third Section</Link>
          </li>
        </ol>

        {/* PAGE CONTENT */}
        <section id="section1" style={sectionStyle}>
          <h1>First Section</h1>
          <p>This is the first part of the single page website.</p>
        </section>

        <section id="section2" style={sectionStyle}>
          <h1>Second Section</h1>
          <p>This is the second part of the single page website.</p>
        </section>

        <section id="section3" style={sectionStyle}>
          <h1>Third Section</h1>
          <p>This is the third part of the single page website.</p>
        </section>

      </div>
    </BrowserRouter>
  );
}

const sectionStyle = {
  padding: "50vh 20px",
  borderBottom: "1px solid #ddd",
};

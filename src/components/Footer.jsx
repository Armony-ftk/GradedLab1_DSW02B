import React from "react";

function Footer() {
  const footerStyles = {
    position: "fixed",
    bottom: 0,
    left: 0,
    width: "100%",
    padding: "20px",
    textAlign: "center",
    boxSizing: "border-box",
  };

  const paragraphStyles = {
    margin: 0,
  };
  return (
    <footer style={footerStyles}>
      <p style={paragraphStyles}>© 2026 FitZone Gym</p>
    </footer>
  );
}

export default Footer;

import React from "react";

function Header() {
  const headerStyles = {
    width: "100%",
    padding: "24px 20px",
    textAlign: "center",
    boxSizing: "border-box",
    borderBottom: "1px solid",
  };

  const headingStyles = {
    margin: 0,
  };

  return (
    <header style={headerStyles}>
      <h1 style={headingStyles}>FitZone Booking System</h1>
    </header>
  );
}

export default Header;

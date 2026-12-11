import React from "react";
import Nav from "./Nav";

function Header() {
  return (
    <header className="site-header">
      <div className="brand-title">Little Lemon</div>
      <Nav />
    </header>
  );
}

export default Header;
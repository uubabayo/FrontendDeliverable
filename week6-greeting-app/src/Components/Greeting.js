import React from "react";

function Greeting({ name }) {
  return (
    <h2>{name ? `Hello, ${name}! 👋` : "Please type your name below."}</h2>
  );
}

export default Greeting;

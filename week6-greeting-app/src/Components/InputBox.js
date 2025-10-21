import React from "react";

function InputBox({ setName }) {
  const handleChange = (e) => setName(e.target.value);

  return (
    <input
      type="text"
      placeholder="Enter your name..."
      onChange={handleChange}
    />
  );
}

export default InputBox;

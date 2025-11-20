import React from "react";

function Person(props) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
      <h2>Name: {props.name}</h2>  {/* Bug: fixed */}
      <p>Age: {props.age}</p>
      <p>Profession: {props.profession}</p>
    </div>
  );
}

export default Person;


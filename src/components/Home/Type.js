import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
         "Network Engineering Student",
"Cybersecurity & AI Enthusiast",
"Penetration Testing (Kali Linux)",
"Machine Learning for Security",
"Linux System Administration"
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;

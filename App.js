import React from "react";
import { createRoot } from "react-dom/client"; // ✅ FIXED

const heading = React.createElement(
  "h1",
  { id: "heading", xyz: "abc" },
  "Hello"
);

console.log(heading, "heading");

const root = createRoot(document.getElementById("root")); // ✅ FIXED
root.render(heading);

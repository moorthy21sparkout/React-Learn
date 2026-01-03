import React from "react";

export const Header = () => {
  /** JSX With Conditional Rendering */
  const isLogin = false;
  const user = isLogin ? "Welcome Buddy" : "Please Login";
  let items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  return (
    <>
      Fragment

        {/* JSX With CSS */}
        <h1 className="Header">Learning React</h1>
        <p className="slogan">Learn More, Be Smart</p>

        {/* JSX With Inline CSS */}
        <h1 style={{ color: "blue", fontStyle: "italic" }}>Let's Goooo!!!!!</h1>
        <h3 style={{ color: "red", fontSize: "30px" }}>Come in</h3>

        <br />

        {/* JSX With Inline CSS and Variable */}
        <p>
          <div style={{ color: "green", fontSize: "30px" }}>{24 + 75}</div>24+75
        </p>

      {/* JSX With Conditional Rendering */}
      <p>{user}</p>

      {/* JSX With List Rendering */}
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </>
  );
};

import React from "react";

const Button = ({ text, borderRadius, bg, className, padding }) => {
  return (
    <div
      className={`${borderRadius ? borderRadius : ""} ${bg ? bg : ""} ${className ? className : ""} ${padding ? padding : "py-2.5 px-3.5"}`}
    >
      {text}
    </div>
  );
};

export default Button;

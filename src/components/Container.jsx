import React from "react";

const Container = ({ children, className = "" }) => {
  return (
    <div className={`mx-auto w-full max-w-300 px-5 ${className}`}>
      {children}
    </div>
  );
};

export default Container;

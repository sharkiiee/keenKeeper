import React from "react";
import "./Loader.css";

const Loader = ({ fullScreen = false }) => {
  return (
    <div
      className={
        fullScreen ? "loader-shell loader-shell--full" : "loader-shell"
      }
    >
      <div className="spinner" aria-label="Loading" role="status" />
    </div>
  );
};

export default Loader;

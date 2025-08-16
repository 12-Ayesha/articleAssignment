import React, { useState } from "react";
import "./Pagination.css";

const Pagination = ({ totalPages }) => {
  const [current, setCurrent] = useState(1);

  return (
    <div className="pagination">
      {[...Array(totalPages)].map((_, i) => (
        <button
          key={i + 1}
          className={`page-btn ${current === i + 1 ? "active" : ""}`}
          onClick={() => setCurrent(i + 1)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
};

export default Pagination;

import React from "react";
import Reactions from "./Reaction";
import "./Comments.css";

const Comments = () => {
  const dummyComments = [
    { id: 1, user: "Sarah", text: "Great article!" },
    { id: 2, user: "David", text: "Very helpful, thanks!" }
  ];

  return (
    <div className="comments-container">
      <h3>Comments</h3>
      {dummyComments.map(c => (
        <div key={c.id} className="comment">
          <strong>{c.user}:</strong> {c.text}
          <Reactions />
        </div>
      ))}
    </div>
  );
};

export default Comments;

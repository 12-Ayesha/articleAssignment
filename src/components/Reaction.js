import React, { useState } from "react";
import "./Reaction.css";
import likeIcon from "./../images/like.png";
import loveIcon from "./../images/heart.png";
import wowIcon from "./../images/wow.png";

const reactions = [
  { id: 1, icon: likeIcon, label: "Like" },
  { id: 2, icon: loveIcon, label: "Love" },
  { id: 3, icon: wowIcon, label: "Wow" },
];

const Reactions = () => {
  const [selected, setSelected] = useState(null);

  return (
    <div className="reactions-container">
      {reactions.map((reaction) => (
        <img
          key={reaction.id}
          src={reaction.icon}
          alt={reaction.label}
          className={`reaction-icon ${selected === reaction.id ? "selected" : ""}`}
          onClick={() => setSelected(reaction.id)}
        />
      ))}
    </div>
  );
};

export default Reactions;

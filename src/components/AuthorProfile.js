import React from "react";
import { useParams, Link } from "react-router-dom";
import "./AuthorProfile.css";
import Author from "./../images/author.avif"

const authorImages = {
  "John Doe": Author,
  "Alice Smith": Author,
  "Michael Lee": Author,
};

const AuthorProfile = () => {
  const { name } = useParams();
  const img = authorImages[name] || "https://i.ibb.co/0s3pdnc/author.jpg";

  return (
    <div className="author-container">
      <img src={img} alt={name} className="author-image"/>
      <h2 className="author-name">{name}</h2>
      <p className="author-bio">
        {name} is a passionate writer who loves sharing knowledge about web development.
      </p>
      <Link to="/" className="back-link">← Back to Articles</Link>
    </div>
  );
};

export default AuthorProfile;

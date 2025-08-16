import React from "react";
import { Link } from "react-router-dom";
import "./ArticleList.css";

const articles = [
  { id: 1, title: "React Components", author: "John Doe", content: "React components let you split the UI into pieces..." },
  { id: 2, title: "Why JavaScript Matters", author: "Alice Smith", content: "JavaScript powers the modern web..." },
  { id: 3, title: "CSS Flexbox Basics", author: "Michael Lee", content: "Flexbox helps arrange items easily..." },
];

const ArticleList = () => {
  return (
    <div className="article-list-container">
      <h1>Articles</h1>
      {articles.map(article => (
        <div key={article.id} className="article-card">
          <h2>{article.title}</h2>
          <p>{article.content.substring(0, 100)}...</p>
          <p>
            By <Link to={`/author/${article.author}`} className="author-link">{article.author}</Link>
          </p>
          <Link to={`/article/${article.id}`} className="read-more">Read More</Link>
        </div>
      ))}
    </div>
  );
};

export default ArticleList;

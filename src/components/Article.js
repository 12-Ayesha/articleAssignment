import React from "react";
import { Link, useParams } from "react-router-dom";
import "./Article.css";
import Reactions from "./Reaction";
import Comments from "./Comments";
import Pagination from "./Pagination";

const articles = [
  { id: 1, title: "React Components", author: "John Doe", content: "React components let you split the UI into independent pieces and reuse them..." },
  { id: 2, title: "Why JavaScript Matters", author: "Alice Smith", content: "JavaScript powers the modern web. It’s essential for frontend and backend..." },
  { id: 3, title: "CSS Flexbox Basics", author: "Michael Lee", content: "Flexbox makes it easy to design flexible responsive layouts without floats..." },
];

const Article = () => {
  const { id } = useParams();
  const article = articles.find(a => a.id === parseInt(id));

  return (
    <div className="article-container">
      {article ? (
        <>
          <h1 className="article-title">{article.title}</h1>
          <p className="article-content">{article.content}</p>
          <p>
            Author: <Link to={`/author/${article.author}`} className="author-link">{article.author}</Link>
          </p>

          <Reactions />
          <Comments />
          <Pagination totalPages={3} />
        </>
      ) : (
        <p>Article not found</p>
      )}
    </div>
  );
};

export default Article;

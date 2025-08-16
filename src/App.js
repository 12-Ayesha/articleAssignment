import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ArticleList from "./components/ArticleList";
import Article from "./components/Article";
import AuthorProfile from "./components/AuthorProfile";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ArticleList />} />
        <Route path="/article/:id" element={<Article />} />
        <Route path="/author/:name" element={<AuthorProfile />} />
      </Routes>
    </Router>
  );
}

export default App;

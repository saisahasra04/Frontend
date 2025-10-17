import React from "react";

export default function ArticleCard({ article }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "12px",
      marginBottom: "10px",
      borderRadius: "6px"
    }}>
      <h3>
        <a href={article.url} target="_blank" rel="noopener noreferrer">
          {article.title}
        </a>
      </h3>
      <div style={{ color: "#666", fontSize: "0.9rem" }}>
        {article.source || ""}{" "}
        {article.published_at
          ? "· " + new Date(article.published_at).toLocaleString()
          : ""}
      </div>
      <p>{article.summary}</p>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import FeedForm from "./components/FeedForm.jsx";
import ArticleCard from "./components/ArticleCard.jsx";

const API_ORIGIN = "http://localhost:8000";

export default function App() {
  const [articles, setArticles] = useState([]);
  const [status, setStatus] = useState("");

  const fetchArticles = async () => {
    const res = await fetch(`${API_ORIGIN}/articles`);
    const data = await res.json();
    setArticles(data);
  };

  const ingestFeed = async (url) => {
    setStatus("Ingesting...");
    try {
      const res = await fetch(`${API_ORIGIN}/ingest`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feed_url: url }),
      });
      const json = await res.json();
      setStatus("Ingested: " + JSON.stringify(json.result));
      fetchArticles();
    } catch (err) {
      setStatus("Error: " + err.message);
    }
  };

  useEffect(() => { fetchArticles(); }, []);

  return (
    <div style={{ maxWidth: "900px", margin: "20px auto", fontFamily: "Arial" }}>
      <h1>News Aggregator MVP</h1>
      <FeedForm onSubmit={ingestFeed} />
      <button onClick={fetchArticles}>Refresh Articles</button>
      <p>{status}</p>
      <div>
        {articles.length === 0 ? (
          <p>No articles yet. Ingest a feed.</p>
        ) : (
          articles.map((a, idx) => <ArticleCard key={idx} article={a} />)
        )}
      </div>
    </div>
  );
}

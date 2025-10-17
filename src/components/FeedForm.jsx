import React, { useState } from "react";

export default function FeedForm({ onSubmit }) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url) {
      onSubmit(url);
      setUrl("");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="url"
        placeholder="Enter feed URL (e.g. https://rss.nytimes.com/services/xml/rss/nyt/Technology.xml)"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        size="60"
        required
      />
      <button type="submit">Ingest Feed</button>
    </form>
  );
}

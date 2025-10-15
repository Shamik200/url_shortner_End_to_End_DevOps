import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const SHORTENER_API = process.env.REACT_APP_SHORTENER_API || 'http://localhost:3001';

function App() {
  const [url, setUrl] = useState('');
  const [urls, setUrls] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUrls();
  }, []);

  const fetchUrls = async () => {
    try {
      const response = await axios.get(`${SHORTENER_API}/api/urls`);
      setUrls(response.data);
    } catch (error) {
      setError('Failed to fetch URLs');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post(`${SHORTENER_API}/api/shorten`, { url });
      setUrls([response.data, ...urls]);
      setUrl('');
    } catch (error) {
      setError('Failed to shorten URL');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>URL Shortener</h1>
      </header>
      
      <main>
        <form onSubmit={handleSubmit} className="shorten-form">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter URL to shorten"
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Shortening...' : 'Shorten URL'}
          </button>
        </form>

        {error && <div className="error">{error}</div>}

        <div className="urls-list">
          <h2>Shortened URLs</h2>
          {urls.map((item) => (
            <div key={item.shortCode} className="url-item">
              <div>Original: <a href={item.originalUrl} target="_blank" rel="noopener noreferrer">{item.originalUrl}</a></div>
              <div>Shortened: <a href={item.shortUrl} target="_blank" rel="noopener noreferrer">{item.shortUrl}</a></div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
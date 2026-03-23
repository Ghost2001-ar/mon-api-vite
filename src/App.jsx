import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);

  
  const apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error(`Erreur HTTP : ${response.status}`);
        }
        const data = await response.json();
        setPosts(data.slice(0, 12)); 
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const fetchPostDetails = async (id) => {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
      const data = await response.json();
      setSelectedPost(data);
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  if (loading) return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Chargement des articles...</p>
    </div>
  );
  
  if (error) return (
    <div className="error-container">
      <h2>❌ Erreur</h2>
      <p>{error}</p>
      <button onClick={() => window.location.reload()}>Réessayer</button>
    </div>
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>📰 API React avec Vite</h1>
        <p>Données provenant de JSONPlaceholder</p>
      </header>

      <div className="container">
        <div className="posts-grid">
          {posts.map((post) => (
            <div 
              key={post.id} 
              className="post-card"
              onClick={() => fetchPostDetails(post.id)}
            >
              <h3>{post.title}</h3>
              <p>{post.body.substring(0, 100)}...</p>
              <small>Article #{post.id}</small>
            </div>
          ))}
        </div>

        {selectedPost && (
          <div className="modal" onClick={() => setSelectedPost(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>{selectedPost.title}</h2>
              <p>{selectedPost.body}</p>
              <button onClick={() => setSelectedPost(null)}>Fermer</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { GAMES } from "../data/games";

function GameDetails({ upvotes, downvotes, onUpvote, onDownvote, comments, onAddComment }) {
  const { id } = useParams();
  const gameId = parseInt(id);
  const game = GAMES.find((g) => g.id === gameId);

  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");

  if (!game) {
    return (
      <div className="details-page">
        <Link to="/" className="back-link">← Back to Home</Link>
        <div style={{ marginTop: '20px' }}>Game not found</div>
      </div>
    );
  }

  const gameComments = comments[gameId] || [];

  function handleSubmitComment() {
    if (!commentName.trim() || !commentText.trim()) {
      alert("Please enter your name and a comment.");
      return;
    }
    onAddComment(gameId, { name: commentName.trim(), text: commentText.trim() });
    setCommentText("");
    alert("Comment posted!");
  }

  return (
    <div className="details-page">
      <Link to="/" className="back-link">← Back to Home</Link>
      <p className="details-para" style={{ marginTop: '20px' }}>🏆 {game.label}</p>

      <div className="details-layout">
        <div className="details-banner">
          <img src={game.banner} alt={game.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>

        <div className="details-info">
          <div className="details-title-bar">
            {game.title}
            <span className="game-rating-tag">{game.rating}</span>
          </div>
          <div className="details-desc">{game.description}</div>
          
          <div className="game-specs-grid">
            <div className="spec-item"><strong>DEVELOPER:</strong> {game.developer}</div>
            <div className="spec-item"><strong>RELEASE DATE:</strong> {game.releaseDate}</div>
            <div className="spec-item"><strong>PLATFORMS:</strong> {game.platforms}</div>
            <div className="spec-item"><strong>GENRE:</strong> {game.genre}</div>
          </div>

          <div className="vote-container">
            <button className="details-upvote-btn" onClick={() => onUpvote(game.id)}>
              ▲ UPVOTE ({upvotes[game.id] || 0})
            </button>
            <button className="details-downvote-btn" onClick={() => onDownvote(game.id)}>
              ▼ DOWNVOTE ({downvotes[game.id] || 0})
            </button>
          </div>
        </div>
      </div>


      <div className="details-divider"></div>
      <div className="details-features-section">
        <h3 className="section-heading">🚀 Key Features</h3>
        <ul className="features-list">
          {game.features.map((feature, index) => (
            <li key={index} className="feature-item">{feature}</li>
          ))}
        </ul>
      </div>

      <div className="details-divider"></div>
      <div className="details-additional">{game.additionalInfo}</div>

      <div className="details-divider"></div>

      <div className="comments-section">
        <h3 className="comments-heading">💬 Player Comments</h3>
        
        <div className="comment-form-box">
          <input
            className="form-input"
            type="text"
            value={commentName}
            onChange={(e) => setCommentName(e.target.value)}
            placeholder="Your Name"
            style={{ marginBottom: '10px' }}
          />
          <textarea
            className="form-input"
            rows={3}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Share your thoughts on this game..."
            style={{ marginBottom: '10px', resize: 'vertical' }}
          />
          <button className="form-submit-btn" style={{ margin: '0' }} onClick={handleSubmitComment}>
            POST COMMENT
          </button>
        </div>

        <div className="details-divider"></div>

        {gameComments.length === 0 ? (
          <p className="comments-empty">No comments yet for {game.title}. Be the first!</p>
        ) : (
          <div className="comments-list">
            {gameComments.map((c, i) => (
              <div className="comment-card" key={i}>
                <span className="comment-author">👤 {c.name}</span>
                <p className="comment-text">{c.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default GameDetails;

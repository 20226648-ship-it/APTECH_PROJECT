import React from "react";
import { GAMES } from "../data/games";

function GuestProfile({ comments }) {
  // Flatten all comments into a single list with game info
  const allComments = Object.entries(comments).flatMap(([gameId, gameComments]) => {
    const game = GAMES.find((g) => g.id === parseInt(gameId));
    return gameComments.map((c) => ({
      ...c,
      gameTitle: game ? game.title : "Unknown Game",
    }));
  });

  return (
    <div className="form-page">
      <h1 className="form-title">👤 Community Hub</h1>
      <div className="form-divider"></div>

      <div className="form-box" style={{ textAlign: 'center' }}>
        <p className="guest-intro">Welcome to the Community Hub! Here you can see what other players are saying across all our games. To join the conversation, simply visit any game's detail page and drop a comment!</p>
      </div>

      <div className="guest-comments-preview">
        <h3 className="comments-heading">🌐 Global Feed</h3>
        {allComments.length === 0 ? (
          <p className="comments-empty">The hub is quiet... be the first to start a discussion on a game page!</p>
        ) : (
          <div className="comments-list">
            {allComments.map((c, i) => (
              <div className="comment-card" key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span className="comment-author">👤 {c.name}</span>
                  <span style={{ fontSize: '11px', color: '#3a86ff', fontWeight: 'bold' }}>on {c.gameTitle}</span>
                </div>
                <p className="comment-text">{c.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default GuestProfile;

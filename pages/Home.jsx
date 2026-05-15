import React, { useState } from "react";
import { Link } from "react-router-dom";
import { GAMES } from "../data/games";
import bannerImage from "../assets/hero.png";

function Home({ upvotes, downvotes, onUpvote, onDownvote }) {
  const [searchTerm, setSearchTerm] = useState("");

  // Find the most upvoted game
  const mostUpvotedGameId = Object.keys(upvotes).reduce((a, b) => (upvotes[a] || 0) > (upvotes[b] || 0) ? a : b, GAMES[0].id);
  const mostUpvotedGame = GAMES.find(g => g.id === parseInt(mostUpvotedGameId));
  
  const featuredGame = GAMES.find(g => g.featured);
  const topGame = GAMES.find(g => g.top);

  const filteredGames = GAMES.filter(game => 
    game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    game.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home-page">
      <div 
        className="hero-banner" 
        style={{ backgroundImage: `linear-gradient(rgba(10, 12, 20, 0.7), rgba(10, 12, 20, 0.7)), url(${bannerImage})` }}
      >
        <div className="hero-content">
          <h1 className="hero-quote">"Precision in Every Pixel, Insight in Every Play."</h1>
          <p className="hero-detail">
            Welcome to Game Insight, the definitive hub for gaming excellence. 
            Discover hidden gems, track the top hits, and join a community of passionate players.
          </p>
        </div>
      </div>

      <div className="home-layout">
        {/* ── MAIN CONTENT ── */}
        <div className="main-content">
          <div className="search-container">
            <input 
              type="text" 
              className="search-bar" 
              placeholder="Search games, genres, or titles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <h2 className="home-heading">
            {searchTerm ? `Results for "${searchTerm}"` : "DISCOVER GAMES"}
          </h2>

          <div className="home-grid">
            {filteredGames.length > 0 ? (
              filteredGames.map((game) => (
                <div className="game-card" key={game.id}>
                  <Link to={`/game-details/${game.id}`} className="game-link">
                    <div className="game-thumbnail">
                      <img
                        src={game.image}
                        alt={game.title}
                        style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "10px" }}
                      />
                    </div>
                    <div className="game-title">{game.title}</div>
                    <div className="game-label-small">{game.label}</div>
                    <div className="game-card-details">
                      <p className="game-card-description">
                        {game.description.length > 120 
                          ? game.description.substring(0, 120) + "..." 
                          : game.description}
                      </p>
                    </div>
                  </Link>
                  <div className="vote-container">
                    <button className="upvote-btn" onClick={() => onUpvote(game.id)}>
                      Up ({upvotes[game.id] || 0})
                    </button>
                    <button className="downvote-btn" onClick={() => onDownvote(game.id)}>
                      Down ({downvotes[game.id] || 0})
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-results">No games match your search.</p>
            )}
          </div>
        </div>

        {/* ── SIDEBAR ── */}
        <aside className="home-sidebar">
          <h3 className="sidebar-title">⚡ HIGHLIGHTS</h3>
          
          {featuredGame && (
            <div className="sidebar-card featured">
              <div className="sidebar-tag">FEATURED</div>
              <Link to={`/game-details/${featuredGame.id}`} className="sidebar-card-link">
                <h4>{featuredGame.title}</h4>
                <p>{featuredGame.label}</p>
              </Link>
            </div>
          )}

          {topGame && (
            <div className="sidebar-card top">
              <div className="sidebar-tag">TOP RATED</div>
              <Link to={`/game-details/${topGame.id}`} className="sidebar-card-link">
                <h4>{topGame.title}</h4>
                <p>{topGame.label}</p>
              </Link>
            </div>
          )}

          {mostUpvotedGame && (
            <div className="sidebar-card voted">
              <div className="sidebar-tag">COMMUNITY PICK</div>
              <Link to={`/game-details/${mostUpvotedGame.id}`} className="sidebar-card-link">
                <h4>{mostUpvotedGame.title}</h4>
                <p>{upvotes[mostUpvotedGame.id] || 0} UPVOTES</p>
              </Link>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export default Home;
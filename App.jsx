import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import GameDetails from "./pages/GameDetails";
import About from "./pages/About";
import GuestProfile from "./pages/GuestProfile";
import { GAMES } from "./data/games";

function App() {
  const [upvotes, setUpvotes] = useState(
    GAMES.reduce((acc, game) => ({ ...acc, [game.id]: 0 }), {})
  );
  const [downvotes, setDownvotes] = useState(
    GAMES.reduce((acc, game) => ({ ...acc, [game.id]: 0 }), {})
  );
  const [comments, setComments] = useState(
    GAMES.reduce((acc, game) => ({ ...acc, [game.id]: [] }), {})
  );

  function handleUpvote(id) {
    setUpvotes((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }

  function handleDownvote(id) {
    setDownvotes((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }

  function handleAddComment(gameId, comment) {
    setComments((prev) => ({
      ...prev,
      [gameId]: [...(prev[gameId] || []), comment],
    }));
  }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home upvotes={upvotes} downvotes={downvotes} onUpvote={handleUpvote} onDownvote={handleDownvote} />} />
        <Route path="/game-details/:id" element={<GameDetails upvotes={upvotes} downvotes={downvotes} onUpvote={handleUpvote} onDownvote={handleDownvote} comments={comments} onAddComment={handleAddComment} />} />
        <Route path="/about" element={<About />} />
        <Route path="/guest" element={<GuestProfile comments={comments} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Routes>
      <Route path="/" element={<HomePage isLoggedIn={isLoggedIn} />} />
      <Route path="/login" element={<SignInPage setIsLoggedIn={setIsLoggedIn} />} />
      <Route path="/signup" element={<SignUpPage setIsLoggedIn={setIsLoggedIn} />} />
    </Routes>
  );
}

export default App;

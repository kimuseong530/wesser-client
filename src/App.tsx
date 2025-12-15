import { useState } from 'react';
import './App.css';

function App() {
  const [weatherInput, setWeatherInput] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getRecommendation = async () => {
    setLoading(true);
    setError('');
    setRecommendation('');
    try {
      const response = await fetch(`http://localhost:8000/recommend_travel?weather=${weatherInput}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setRecommendation(data.message);
    } catch (e) {
      if (e instanceof Error) {
        setError(`Failed to fetch recommendation: ${e.message}`);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Wesser Travel Recommender</h1>
      <div className="card">
        <input
          type="text"
          value={weatherInput}
          onChange={(e) => setWeatherInput(e.target.value)}
          placeholder="Enter current weather (e.g., 'sunny', 'rainy', 'snowy')"
        />
        <button onClick={getRecommendation} disabled={loading}>
          {loading ? 'Getting Recommendation...' : 'Get Travel Recommendation'}
        </button>
      </div>
      {error && <p className="error-message">{error}</p>}
      {recommendation && (
        <div className="recommendation-output">
          <h2>Your Travel Recommendation:</h2>
          <p>{recommendation}</p>
        </div>
      )}
    </div>
  );
}

export default App;


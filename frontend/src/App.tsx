import { useState } from 'react'
import api from './api/axios.js'
import './App.css'

function App() {
  const [dev, setDev] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getDev = async () => {
    setLoading(true);
    setError("");

    const response = await api.get('/dev/1');
    try {
      setDev(response.data);
    } catch (error) {
      setError("Failed to load developer");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>KnowBase-AI Developer Details</h1>
      <button onClick={getDev}>
        Get Developer Details
      </button>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {dev && (
        <div>
          <h2>Developer Information</h2>
          <p>ID: {dev.id}</p>
          <p>Name: {dev.name}</p>
          <p>Branch: {dev.branch}</p>
        </div>
      )}
    </div>
  )
}

export default App

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import client from '../api/client';

const TournamentList = () => {
  const [tournaments, setTournaments] = useState([]);
  const [error, setError] = useState('');
  const role = localStorage.getItem('role');

  const fetchTournaments = async () => {
    try {
      const response = await client.get('/tournaments/');
      setTournaments(response.data);
    } catch (err) {
      setError('Failed to fetch tournaments');
    }
  };

  useEffect(() => {
    fetchTournaments();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this tournament?')) {
      try {
        await client.delete(`/tournaments/${id}`);
        fetchTournaments();
      } catch (err) {
        setError('Failed to delete tournament');
      }
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Tournaments</h2>
        {role === 'admin' && (
          <Link to="/tournaments/create" className="btn btn-primary">
            + Create Tournament
          </Link>
        )}
      </div>

      {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}

      <div className="grid">
        {tournaments.map((tournament) => (
          <div key={tournament.id} className="card glass-panel">
            <h3 className="card-title">{tournament.name}</h3>
            <div className="card-subtitle">{tournament.sport}</div>
            <p><strong>Venue:</strong> {tournament.venue}</p>
            <p><strong>Start Date:</strong> {new Date(tournament.start_date).toLocaleDateString()}</p>
            <p><strong>Max Teams:</strong> {tournament.max_teams}</p>
            
            {role === 'admin' && (
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem' }}>
                <Link to={`/tournaments/${tournament.id}/edit`} className="btn btn-primary" style={{ flex: 1, padding: '0.5rem' }}>
                  Edit
                </Link>
                <button onClick={() => handleDelete(tournament.id)} className="btn btn-danger" style={{ flex: 1, padding: '0.5rem' }}>
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
        {tournaments.length === 0 && !error && <p>No tournaments available.</p>}
      </div>
    </div>
  );
};

export default TournamentList;

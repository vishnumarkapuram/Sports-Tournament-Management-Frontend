import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import client from '../api/client';
import { jwtDecode } from 'jwt-decode';

const TeamList = () => {
  const [teams, setTeams] = useState([]);
  const [error, setError] = useState('');
  const role = localStorage.getItem('role');
  const token = localStorage.getItem('token');
  
  let userId = null;
  if (token) {
    try {
      userId = jwtDecode(token).user_id;
    } catch (e) {
      console.error(e);
    }
  }

  const fetchTeams = async () => {
    try {
      const url = role === 'admin' ? '/teams/' : '/teams/me';
      const response = await client.get(url);
      setTeams(response.data);
    } catch (err) {
      setError('Failed to fetch teams');
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this team?')) {
      try {
        await client.delete(`/teams/${id}`);
        fetchTeams();
      } catch (err) {
        setError('Failed to delete team');
      }
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await client.put(`/teams/${id}/status`, { status });
      fetchTeams();
    } catch (err) {
      setError('Failed to update team status');
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>{role === 'admin' ? 'All Teams' : 'My Teams'}</h2>
        <Link to="/teams/register" className="btn btn-primary">
          + Register Team
        </Link>
      </div>

      {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}

      <div className="grid">
        {teams.map((team) => (
          <div key={team.id} className="card glass-panel">
            <h3 className="card-title">{team.team_name}</h3>
            <div className="card-subtitle">Captain: {team.captain_name}</div>
            <p><strong>Status:</strong> {team.status}</p>
            <p><strong>Tournament ID:</strong> {team.tournament_id}</p>
            {role === 'admin' && <p><strong>Registered By:</strong> {team.registered_by}</p>}
            
            {(role === 'admin' || team.registered_by === userId || (team.registered_by && typeof team.registered_by === 'string')) && (
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem' }}>
                <Link to={`/teams/${team.id}/edit`} className="btn btn-primary" style={{ flex: 1, padding: '0.5rem' }}>
                  Edit
                </Link>
                {role === 'admin' && (
                  <button onClick={() => handleDelete(team.id)} className="btn btn-danger" style={{ flex: 1, padding: '0.5rem' }}>
                    Delete
                  </button>
                )}
              </div>
            )}

            {role === 'admin' && team.status === 'Pending' && (
              <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => handleStatusUpdate(team.id, 'Approved')} className="btn btn-primary" style={{ flex: 1, padding: '0.5rem', backgroundColor: 'var(--success)', border: 'none' }}>
                  Approve
                </button>
                <button onClick={() => handleStatusUpdate(team.id, 'Rejected')} className="btn btn-danger" style={{ flex: 1, padding: '0.5rem', color: 'white', backgroundColor: 'var(--danger)' }}>
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
        {teams.length === 0 && !error && <p>No teams available.</p>}
      </div>
    </div>
  );
};

export default TeamList;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';

const RegisterTeamPage = () => {
  const navigate = useNavigate();
  const [tournaments, setTournaments] = useState([]);
  const [formData, setFormData] = useState({
    team_name: '',
    captain_name: '',
    tournament_id: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTournaments = async () => {
      try {
        const response = await client.get('/tournaments/');
        setTournaments(response.data);
        if (response.data.length > 0) {
          setFormData(prev => ({ ...prev, tournament_id: response.data[0].id }));
        }
      } catch (err) {
        setError('Failed to load tournaments for registration.');
      }
    };
    fetchTournaments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await client.post('/teams/', {
        ...formData,
        tournament_id: parseInt(formData.tournament_id)
      });
      navigate('/teams');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to register team');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="card glass-panel animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2>Register Team</h2>
      {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Select Tournament</label>
          <select 
            name="tournament_id" 
            className="form-input" 
            required 
            onChange={handleChange} 
            value={formData.tournament_id}
            style={{ backgroundColor: 'rgba(15, 23, 42, 0.9)' }}
          >
            {tournaments.map(t => (
              <option key={t.id} value={t.id}>{t.name} ({t.sport})</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Team Name</label>
          <input type="text" name="team_name" className="form-input" required onChange={handleChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Captain Name</label>
          <input type="text" name="captain_name" className="form-input" required onChange={handleChange} />
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Register</button>
          <button type="button" onClick={() => navigate('/teams')} className="btn glass-panel" style={{ flex: 1, border: '1px solid var(--glass-border)', color: 'white' }}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default RegisterTeamPage;

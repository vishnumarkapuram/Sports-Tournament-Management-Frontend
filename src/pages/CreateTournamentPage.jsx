import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';

const CreateTournamentPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    sport: '',
    start_date: '',
    venue: '',
    max_teams: 10
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await client.post('/tournaments/', formData);
      navigate('/tournaments');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create tournament');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="card glass-panel animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2>Create Tournament</h2>
      {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Tournament Name</label>
          <input type="text" name="name" className="form-input" required onChange={handleChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Sport</label>
          <input type="text" name="sport" className="form-input" required onChange={handleChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Start Date</label>
          <input type="datetime-local" name="start_date" className="form-input" required onChange={handleChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Venue</label>
          <input type="text" name="venue" className="form-input" required onChange={handleChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Max Teams</label>
          <input type="number" name="max_teams" className="form-input" required min="2" onChange={handleChange} value={formData.max_teams} />
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Create</button>
          <button type="button" onClick={() => navigate('/tournaments')} className="btn glass-panel" style={{ flex: 1, border: '1px solid var(--glass-border)', color: 'white' }}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default CreateTournamentPage;

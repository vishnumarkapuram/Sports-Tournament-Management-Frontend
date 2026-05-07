import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import client from '../api/client';

const EditTeamPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    team_name: '',
    captain_name: '',
    tournament_id: 0
  });
  const [error, setError] = useState('');
  const role = localStorage.getItem('role');

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const url = role === 'admin' ? '/teams/' : '/teams/me';
        const response = await client.get(url);
        const team = response.data.find(t => t.id === parseInt(id));
        if (team) {
          setFormData({
            team_name: team.team_name,
            captain_name: team.captain_name,
            tournament_id: team.tournament_id
          });
        } else {
          setError('Team not found or not authorized');
        }
      } catch (err) {
        setError('Failed to fetch team data');
      }
    };
    fetchTeam();
  }, [id, role]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await client.put(`/teams/${id}`, {
        team_name: formData.team_name,
        captain_name: formData.captain_name,
        tournament_id: formData.tournament_id // Note: API might not use this for update, but passing it anyway based on schema
      });
      navigate('/teams');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to update team');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="card glass-panel animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2>Edit Team</h2>
      {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Team Name</label>
          <input type="text" name="team_name" className="form-input" required onChange={handleChange} value={formData.team_name} />
        </div>
        <div className="form-group">
          <label className="form-label">Captain Name</label>
          <input type="text" name="captain_name" className="form-input" required onChange={handleChange} value={formData.captain_name} />
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Update</button>
          <button type="button" onClick={() => navigate('/teams')} className="btn glass-panel" style={{ flex: 1, border: '1px solid var(--glass-border)', color: 'white' }}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default EditTeamPage;

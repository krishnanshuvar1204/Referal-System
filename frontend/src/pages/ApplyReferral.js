import React, { useState } from 'react';
import { applyReferral } from '../api';

const ApplyReferral = () => {
  const [referralCode, setReferralCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const userId = localStorage.getItem('userId');
    if (!userId) {
      setError('Please register first');
      setLoading(false);
      return;
    }

    try {
      const response = await applyReferral({ userId, referralCode });
      setSuccess(response);
      setReferralCode('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to apply referral');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2>Apply Referral</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Referral Code</label>
          <input
            type="text"
            value={referralCode}
            onChange={(e) => setReferralCode(e.target.value)}
            placeholder="Enter referral code"
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Applying...' : 'Apply Referral'}
        </button>
      </form>

      {success && (
        <div className="success">
          <p>Referral applied successfully!</p>
          <p><strong>Your coins: {success.user.coins}</strong></p>
        </div>
      )}

      {error && (
        <div className="error">
          <p>{error}</p>
        </div>
      )}
    </div>
  );
};

export default ApplyReferral;

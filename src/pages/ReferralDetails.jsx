import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getReferrals } from '../services/api';

// Format helper: profit is in cents, divide by 100 and format as USD without decimals
const formatProfit = (cents) => {
  if (cents === undefined || cents === null) return '$0';
  const dollars = cents / 100;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(dollars);
};

// Format helper: convert YYYY-MM-DD to YYYY/MM/DD
const formatDate = (dateString) => {
  if (!dateString) return '';
  return dateString.replace(/-/g, '/');
};

function ReferralDetails() {
  const { id } = useParams();
  const [referral, setReferral] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReferralDetail = async () => {
      setLoading(true);
      setError('');
      
      try {
        // 1. Try to load from sessionStorage cache
        const cachedListString = sessionStorage.getItem('referrals_list');
        let foundReferral = null;
        
        if (cachedListString) {
          const list = JSON.parse(cachedListString);
          foundReferral = list.find(item => item.id === Number(id));
        }

        // 2. If not found in cache, fetch from API (handles page reload)
        if (!foundReferral) {
          const response = await getReferrals();
          if (response.data?.success && response.data?.data?.referrals) {
            const list = response.data.data.referrals;
            sessionStorage.setItem('referrals_list', JSON.stringify(list));
            foundReferral = list.find(item => item.id === Number(id));
          }
        }

        if (foundReferral) {
          setReferral(foundReferral);
        } else {
          setError(`Referral with ID ${id} was not found.`);
        }
      } catch (err) {
        console.error(err);
        setError('Failed to load referral details from the server.');
      } finally {
        setLoading(false);
      }
    };

    fetchReferralDetail();
  }, [id]);

  return (
    <div className="detail-container">
      <header className="detail-header">
        <h1 className="detail-title">Referral Details</h1>
        <p className="detail-subtitle">Partner transaction logs</p>
      </header>

      {loading ? (
        <div className="card skeleton-card-large"></div>
      ) : error ? (
        <div className="error-alert">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="alert-icon">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{error}</span>
        </div>
      ) : referral ? (
        <div className="detail-grid-single animate-fade-in">
          <div className="detail-card card">
            <div className="detail-fields-list" style={{ marginBottom: '2rem' }}>
              <div className="detail-field-row">
                <span className="field-label">Referral ID</span>
                <span className="field-value font-mono">{referral.id}</span>
              </div>
              <div className="detail-field-row">
                <span className="field-label">Name</span>
                <span className="field-value font-semibold">{referral.name}</span>
              </div>
              <div className="detail-field-row">
                <span className="field-label">Service Name</span>
                <span className="field-value">{referral.serviceName}</span>
              </div>
              <div className="detail-field-row">
                <span className="field-label">Date</span>
                <span className="field-value">{formatDate(referral.date)}</span>
              </div>
              <div className="detail-field-row">
                <span className="field-label">Profit</span>
                <span className="field-value font-mono text-emerald font-semibold">
                  {formatProfit(referral.profit)}
                </span>
              </div>
            </div>
            
            <div className="detail-actions" style={{ display: 'flex', justifyContent: 'flex-start' }}>
              <Link to="/" className="btn-primary">
                Back to dashboard
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default ReferralDetails;

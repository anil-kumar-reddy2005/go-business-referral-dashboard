import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getReferrals } from '../services/api';
import MetricCard from '../components/MetricCard';
import ReferralTable from '../components/ReferralTable';

function Dashboard() {
  const [metrics, setMetrics] = useState([]);
  const [serviceSummary, setServiceSummary] = useState(null);
  const [referralInfo, setReferralInfo] = useState({ link: '', code: '' });
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Search and sort states
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sort, setSort] = useState('desc');

  // Copy status states
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const navigate = useNavigate();

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  // Fetch referrals data from API on mount and when search or sort changes
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError('');
      try {
        const params = {};
        if (debouncedSearch) {
          params.search = debouncedSearch;
        }
        if (sort) {
          params.sort = sort;
        }

        const response = await getReferrals(params);
        const resData = response.data;

        if (resData.success) {
          setMetrics(resData.data.metrics || []);
          setServiceSummary(resData.data.serviceSummary || null);
          setReferralInfo(resData.data.referral || { link: '', code: '' });
          setReferrals(resData.data.referrals || []);
          
          // Save the current referrals list to sessionStorage so the details page can retrieve it instantly
          sessionStorage.setItem('referrals_list', JSON.stringify(resData.data.referrals || []));
        } else {
          setError(resData.message || 'Failed to retrieve referral data.');
        }
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || 'Error communicating with server API.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [debouncedSearch, sort]);

  const handleCopyLink = () => {
    if (referralInfo.link) {
      navigator.clipboard.writeText(referralInfo.link);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleCopyCode = () => {
    if (referralInfo.code) {
      navigator.clipboard.writeText(referralInfo.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const handleRowClick = (id) => {
    navigate(`/referral/${id}`);
  };

  return (
    <div className="dashboard-container">
      {/* Heading Header */}
      <header className="dashboard-header animate-fade-in">
        <h1 className="dashboard-title">Referral Dashboard</h1>
        <p className="dashboard-subtitle">
          Track your referrals, earnings, and partner activity in one place.
        </p>
      </header>

      {error && (
        <div className="error-alert">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="alert-icon">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      {/* Grid containing Service Summary & Share Cards */}
      <div className="dashboard-top-grid">
        {/* Service Summary Section */}
        <section className="summary-section card">
          <h3 className="section-title">Service summary</h3>
          {loading && !serviceSummary ? (
            <div className="skeleton-loader-bar"></div>
          ) : serviceSummary ? (
            <div className="summary-details">
              <div className="summary-row">
                <span className="summary-label">Service</span>
                <span className="summary-value font-semibold">{serviceSummary.service}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Your Referrals</span>
                <span className="summary-value font-semibold">{serviceSummary.yourReferrals}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Active Referrals</span>
                <span className="summary-value font-semibold text-indigo">{serviceSummary.activeReferrals}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Total Ref. Earnings</span>
                <span className="summary-value font-semibold text-emerald">{serviceSummary.totalRefEarnings}</span>
              </div>
            </div>
          ) : (
            <div className="empty-state">No summary available.</div>
          )}
        </section>

        {/* Share Referral Section */}
        <section className="share-section card">
          <h3 className="section-title">Refer friends and earn more</h3>
          <p className="share-description">
            Share your exclusive link or referral code with your colleagues and friends to earn bonuses.
          </p>
          
          <div className="share-fields">
            {/* Referral Link */}
            <div className="share-group">
              <label className="share-label">Referral Link</label>
              <div className="copy-input-wrapper">
                <input
                  type="text"
                  readOnly
                  value={loading && !referralInfo.link ? 'Loading...' : referralInfo.link}
                  className="copy-input"
                />
                <button
                  onClick={handleCopyLink}
                  className={`btn-copy ${copiedLink ? 'copied' : ''}`}
                  disabled={!referralInfo.link}
                  title="Copy link"
                >
                  {copiedLink ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Referral Code */}
            <div className="share-group">
              <label className="share-label">Referral Code</label>
              <div className="copy-input-wrapper">
                <input
                  type="text"
                  readOnly
                  value={loading && !referralInfo.code ? 'Loading...' : referralInfo.code}
                  className="copy-input font-mono font-semibold"
                />
                <button
                  onClick={handleCopyCode}
                  className={`btn-copy ${copiedCode ? 'copied' : ''}`}
                  disabled={!referralInfo.code}
                  title="Copy code"
                >
                  {copiedCode ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Overview Metrics Section */}
      <section className="metrics-section">
        <h3 className="section-title">Overview</h3>
        {loading && metrics.length === 0 ? (
          <div className="metrics-grid-skeleton">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="metric-card skeleton-card"></div>
            ))}
          </div>
        ) : (
          <div className="metrics-grid">
            {metrics.map((metric) => (
              <MetricCard
                key={metric.id}
                id={metric.id}
                label={metric.label}
                value={metric.value}
                kind={metric.kind}
              />
            ))}
          </div>
        )}
      </section>

      {/* Referrals Table Section */}
      <section className="table-section">
        {loading && referrals.length === 0 ? (
          <div className="table-card skeleton-card-large"></div>
        ) : (
          <ReferralTable
            key={`${debouncedSearch}_${sort}`}
            referrals={referrals}
            search={search}
            onSearchChange={setSearch}
            sort={sort}
            onSortChange={setSort}
            onRowClick={handleRowClick}
          />
        )}
      </section>
    </div>
  );
}

export default Dashboard;

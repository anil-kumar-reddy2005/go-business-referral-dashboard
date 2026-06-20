import { useState } from 'react';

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

function ReferralTable({
  referrals,
  search,
  onSearchChange,
  sort,
  onSortChange,
  onRowClick
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;


  // Calculate pagination details
  const totalEntries = referrals.length;
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = referrals.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(totalEntries / rowsPerPage) || 1;

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Generate page numbers array
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  // Footer showing text details e.g. "Showing 1–10 of 50 entries"
  const entryStart = totalEntries === 0 ? 0 : indexOfFirstRow + 1;
  const entryEnd = Math.min(indexOfLastRow, totalEntries);

  return (
    <div className="table-card">
      <div className="table-card-header">
        <h3 className="section-title">All referrals</h3>
        
        <div className="table-controls">
          {/* Search Box */}
          <div className="search-box">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="search-icon">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Name or service…"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="search-input"
              aria-label="Search referrals by name or service"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="sort-box">
            <label htmlFor="sort-select" className="sort-label">Sort by date</label>
            <select
              id="sort-select"
              value={sort}
              onChange={(e) => onSortChange(e.target.value)}
              className="sort-select"
            >
              <option value="desc">Newest first (desc)</option>
              <option value="asc">Oldest first (asc)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table Body */}
      <div className="table-responsive">
        <table className="referrals-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Service</th>
              <th>Date</th>
              <th>Profit</th>
            </tr>
          </thead>
          <tbody>
            {currentRows.length > 0 ? (
              currentRows.map((ref) => (
                <tr key={ref.id} onClick={() => onRowClick(ref.id)} className="clickable-row">
                  <td className="font-semibold">{ref.name}</td>
                  <td>
                    <span className="badge-service">{ref.serviceName}</span>
                  </td>
                  <td>{formatDate(ref.date)}</td>
                  <td className="font-mono text-emerald font-semibold">{formatProfit(ref.profit)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="empty-state">
                  No referrals found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="table-card-footer">
        <span className="entries-info">
          Showing {entryStart}–{entryEnd} of {totalEntries} entries
        </span>
        
        {totalPages > 1 && (
          <div className="pagination-controls">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="btn-pagination btn-prev-next"
            >
              Previous
            </button>
            
            <div className="page-numbers">
              {pageNumbers.map((num) => (
                <button
                  key={num}
                  onClick={() => handlePageClick(num)}
                  className={`btn-pagination btn-page-number ${currentPage === num ? 'active' : ''}`}
                >
                  {num}
                </button>
              ))}
            </div>
            
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="btn-pagination btn-prev-next"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ReferralTable;

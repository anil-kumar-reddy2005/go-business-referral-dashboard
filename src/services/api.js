import axios from 'axios';
import Cookies from 'js-cookie';

const API_BASE_URL = 'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Request interceptor to add Authorization token dynamically
api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const login = (email, password) => {
  return api.post('/auth/signin', { email, password });
};

// 50 realistic mock items for demo account support
const MOCK_REFERRALS = [
  { id: 1, name: 'Anil Kumar', serviceName: 'Frontend Development', date: '2026-06-18', profit: 150000 },
  { id: 2, name: 'Sunil Sharma', serviceName: 'Backend Development', date: '2026-06-15', profit: 245000 },
  { id: 3, name: 'Rohan Gupta', serviceName: 'UI Design', date: '2026-06-12', profit: 89000 },
  { id: 4, name: 'Priya Patel', serviceName: 'QA Engineering', date: '2026-06-10', profit: 120000 },
  { id: 5, name: 'Amit Singh', serviceName: 'DevOps Setup', date: '2026-06-08', profit: 310000 },
  { id: 6, name: 'Neha Sharma', serviceName: 'Frontend Development', date: '2026-06-05', profit: 175000 },
  { id: 7, name: 'Karan Malhotra', serviceName: 'Backend Development', date: '2026-06-01', profit: 220000 },
  { id: 8, name: 'Geeta Rao', serviceName: 'Mobile App', date: '2026-05-28', profit: 450000 },
  { id: 9, name: 'Vijay Verma', serviceName: 'SEO Optimization', date: '2026-05-25', profit: 65000 },
  { id: 10, name: 'Sanjay Dutt', serviceName: 'Database Design', date: '2026-05-20', profit: 135000 },
  { id: 11, name: 'Anjali Desai', serviceName: 'Frontend Development', date: '2026-05-18', profit: 190000 },
  { id: 12, name: 'Rajesh Koothrappali', serviceName: 'Astrophysics App', date: '2026-05-15', profit: 540000 },
  { id: 13, name: 'Howard Wolowitz', serviceName: 'Robotics Integration', date: '2026-05-12', profit: 320000 },
  { id: 14, name: 'Sheldon Cooper', serviceName: 'Quantum Computing', date: '2026-05-09', profit: 850000 },
  { id: 15, name: 'Leonard Hofstadter', serviceName: 'Laser Tech', date: '2026-05-06', profit: 420000 },
  { id: 16, name: 'Penny Hofstadter', serviceName: 'Sales Strategy', date: '2026-05-03', profit: 150000 },
  { id: 17, name: 'Bernadette Rostenkowski', serviceName: 'Microbiology App', date: '2026-04-30', profit: 620000 },
  { id: 18, name: 'Amy Farrah Fowler', serviceName: 'Neurobiology App', date: '2026-04-27', profit: 590000 },
  { id: 19, name: 'Stuart Bloom', serviceName: 'E-Commerce Store', date: '2026-04-24', profit: 45000 },
  { id: 20, name: 'Barry Kripke', serviceName: 'Plasma Physics', date: '2026-04-21', profit: 210000 },
  { id: 21, name: 'Arthur Pendragon', serviceName: 'Camelot Portal', date: '2026-04-18', profit: 750000 },
  { id: 22, name: 'Merlin Ambrosius', serviceName: 'Spells Engine', date: '2026-04-15', profit: 999900 },
  { id: 23, name: 'Guinevere Leodegrance', serviceName: 'Royal Layout', date: '2026-04-12', profit: 180000 },
  { id: 24, name: 'Lancelot du Lac', serviceName: 'Defense Security', date: '2026-04-09', profit: 350000 },
  { id: 25, name: 'Gawain Orkney', serviceName: 'Frontend Development', date: '2026-04-06', profit: 140000 },
  { id: 26, name: 'Galahad Corbenic', serviceName: 'Holy Grail Finder', date: '2026-04-03', profit: 880000 },
  { id: 27, name: 'Kay Seneschal', serviceName: 'Operations Audit', date: '2026-03-31', profit: 110000 },
  { id: 28, name: 'Bedivere Lucan', serviceName: 'Excalibur Custody', date: '2026-03-28', profit: 230000 },
  { id: 29, name: 'Tristan Lyonesse', serviceName: 'Music Streaming', date: '2026-03-25', profit: 9500 },
  { id: 30, name: 'Ywain Urien', serviceName: 'Adventure Logs', date: '2026-03-20', profit: 125000 },
  { id: 31, name: 'Harry Potter', serviceName: 'Hogwarts Portal', date: '2026-03-18', profit: 820000 },
  { id: 32, name: 'Ron Weasley', serviceName: 'Chess Engine', date: '2026-03-15', profit: 60000 },
  { id: 33, name: 'Hermione Granger', serviceName: 'Library Search', date: '2026-03-12', profit: 950000 },
  { id: 34, name: 'Albus Dumbledore', serviceName: 'Elder Guard', date: '2026-03-09', profit: 1200000 },
  { id: 35, name: 'Severus Snape', serviceName: 'Potions Formulae', date: '2026-03-06', profit: 530000 },
  { id: 36, name: 'Minerva McGonagall', serviceName: 'Transfiguration App', date: '2026-03-03', profit: 460000 },
  { id: 37, name: 'Rubeus Hagrid', serviceName: 'Beasts Catalog', date: '2026-02-28', profit: 80000 },
  { id: 38, name: 'Draco Malfoy', serviceName: 'Pureblood Network', date: '2026-02-25', profit: 380000 },
  { id: 39, name: 'Luna Lovegood', serviceName: 'Quibbler Blog', date: '2026-02-20', profit: 50000 },
  { id: 40, name: 'Neville Longbottom', serviceName: 'Herbology Tracker', date: '2026-02-15', profit: 160000 },
  { id: 41, name: 'Ginny Weasley', serviceName: 'Quidditch Stats', date: '2026-02-12', profit: 210000 },
  { id: 42, name: 'Fred Weasley', serviceName: 'Prank Shop E-com', date: '2026-02-09', profit: 450000 },
  { id: 43, name: 'George Weasley', serviceName: 'Prank Shop E-com', date: '2026-02-06', profit: 450000 },
  { id: 44, name: 'Percy Weasley', serviceName: 'Ministry Workflow', date: '2026-02-03', profit: 90000 },
  { id: 45, name: 'Charlie Weasley', serviceName: 'Dragon Care', date: '2026-01-30', profit: 180000 },
  { id: 46, name: 'Bill Weasley', serviceName: 'Gringotts Security', date: '2026-01-27', profit: 340000 },
  { id: 47, name: 'Arthur Weasley', serviceName: 'Muggle Tech Audit', date: '2026-01-24', profit: 70000 },
  { id: 48, name: 'Molly Weasley', serviceName: 'Household Manager', date: '2026-01-21', profit: 130000 },
  { id: 49, name: 'Lily Potter', serviceName: 'Protection Spell', date: '2026-01-18', profit: 500000 },
  { id: 50, name: 'James Potter', serviceName: 'Marauder Map', date: '2026-01-15', profit: 400000 }
];

const mockGetReferrals = (params) => {
  let filtered = [...MOCK_REFERRALS];
  
  if (params.search) {
    const query = params.search.toLowerCase();
    filtered = filtered.filter(item => 
      item.name.toLowerCase().includes(query) || 
      item.serviceName.toLowerCase().includes(query)
    );
  }

  if (params.sort) {
    const isAsc = params.sort === 'asc';
    filtered.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return isAsc ? dateA - dateB : dateB - dateA;
    });
  } else {
    // Default descending
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  const metrics = [
    { id: 'balance', label: 'Total Balance', value: '$9,568.00', kind: 'currency' },
    { id: 'discountPct', label: 'Discount Percentage', value: '60%', kind: 'percent' },
    { id: 'totalRef', label: 'Total Referral', value: '50', kind: 'number' },
    { id: 'discountAmt', label: 'Discount Amount', value: '$300', kind: 'currency' },
    { id: 'commissionAmt', label: 'Commission Amount', value: '$465.00', kind: 'currency' },
    { id: 'totalEarn', label: 'Total Earning', value: '$158.00', kind: 'currency' },
    { id: 'commissionDisc', label: 'Commission Discount', value: '40%', kind: 'percent' },
    { id: 'bankTransfer', label: 'Total Bank Transfer', value: '$534.00', kind: 'currency' }
  ];

  const serviceSummary = {
    service: 'some service',
    yourReferrals: '0 + 0',
    activeReferrals: '0 + 0',
    totalRefEarnings: '$0.00'
  };

  const referral = {
    link: 'https://gobusiness.com/?referral=ABCXYZ',
    code: 'ABCXYZ'
  };

  return Promise.resolve({
    data: {
      success: true,
      data: {
        metrics,
        serviceSummary,
        referral,
        referrals: filtered,
        totalEntries: filtered.length,
        sort: params.sort || 'desc'
      }
    }
  });
};

export const getReferrals = (params = {}) => {
  const token = Cookies.get('jwt_token');
  if (token && token.startsWith('demo-jwt-token-')) {
    return mockGetReferrals(params);
  }
  return api.get('/referrals', { params });
};

export default api;

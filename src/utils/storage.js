/**
 * User data structure stored in localStorage
 * @typedef {Object} UserData
 * @property {boolean} loggedIn - Whether user is logged in
 * @property {string} userName - User's display name
 * @property {string} [email] - User's email
 * @property {string} [avatar] - User's avatar URL
 * @property {string} [role] - User role (admin, user, etc.)
 * @property {number} [lastLogin] - Timestamp of last login
 * @property {string} [theme] - Theme preference (light, dark)
 * @property {Object} [preferences] - Additional user preferences
 */

const STORAGE_KEY = 'user';

/**
 * Initialize default user data
 */
const DEFAULT_USER = {
  loggedIn: false,
  userName: '',
  email: '',
  avatar: '',
  role: 'user',
  lastLogin: null,
  theme: 'dark',
  preferences: {}
};

/**
 * Get all user data from localStorage
 * @returns {UserData}
 */
export function getUserData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error reading user data from localStorage:', error);
  }
  return { ...DEFAULT_USER };
}

/**
 * Save user data to localStorage
 * @param {Partial<UserData>} userData - User data to save
 * @returns {boolean} - Success status
 */
export function saveUserData(userData) {
  try {
    const currentData = getUserData();
    const mergedData = { ...currentData, ...userData };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mergedData));
    return true;
  } catch (error) {
    console.error('Error saving user data to localStorage:', error);
    return false;
  }
}

/**
 * Update specific user field
 * @param {string} key - Field key to update
 * @param {any} value - New value
 * @returns {boolean} - Success status
 */
export function updateUserField(key, value) {
  try {
    const currentData = getUserData();
    currentData[key] = value;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentData));
    return true;
  } catch (error) {
    console.error(`Error updating user field "${key}":`, error);
    return false;
  }
}

/**
 * Login user with credentials
 * @param {Object} loginData - Login information
 * @param {string} loginData.email - User email
 * @param {string} [loginData.userName] - User display name (optional)
 * @param {string} [loginData.avatar] - Avatar URL (optional)
 * @param {string} [loginData.role] - User role (optional, default: 'user')
 * @returns {boolean} - Success status
 */
export function loginUser(loginData) {
  try {
    const userData = {
      loggedIn: true,
      email: loginData.email,
      userName: loginData.userName || loginData.email.split('@')[0] || 'User',
      avatar: loginData.avatar || '',
      role: loginData.role || 'user',
      lastLogin: Date.now(),
      theme: loginData.theme || 'dark',
      preferences: loginData.preferences || {}
    };
    return saveUserData(userData);
  } catch (error) {
    console.error('Error logging in user:', error);
    return false;
  }
}

/**
 * Logout user - clear session data
 * @returns {boolean} - Success status
 */
export function logoutUser() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...DEFAULT_USER }));
    return true;
  } catch (error) {
    console.error('Error logging out user:', error);
    return false;
  }
}

/**
 * Check if user is logged in
 * @returns {boolean}
 */
export function isLoggedIn() {
  const userData = getUserData();
  return userData.loggedIn === true;
}

/**
 * Get user name
 * @returns {string}
 */
export function getUserName() {
  const userData = getUserData();
  return userData.userName || 'User';
}

/**
 * Clear all user data
 * @returns {boolean} - Success status
 */
export function clearUserData() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing user data:', error);
    return false;
  }
}

/**
 * ===== SEARCH HISTORY FUNCTIONS =====
 */

const SEARCH_HISTORY_KEY = 'searchHistory';
const MAX_SEARCH_HISTORY = 20;

/**
 * Add search query to history
 * @param {string} query - Search query to add
 * @returns {boolean} - Success status
 */
export function addSearchHistory(query) {
  if (!query || typeof query !== 'string') return false;
  try {
    const trimmed = query.trim();
    if (!trimmed) return false;
    
    let history = getSearchHistory();
    // Remove duplicate if exists
    history = history.filter(q => q.toLowerCase() !== trimmed.toLowerCase());
    // Add to front
    history.unshift(trimmed);
    // Keep only max items
    history = history.slice(0, MAX_SEARCH_HISTORY);
    
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(history));
    return true;
  } catch (error) {
    console.error('Error adding to search history:', error);
    return false;
  }
}

/**
 * Get search history array
 * @returns {string[]} - Array of search queries
 */
export function getSearchHistory() {
  try {
    const stored = localStorage.getItem(SEARCH_HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading search history:', error);
    return [];
  }
}

/**
 * Remove specific search query from history
 * @param {string} query - Search query to remove
 * @returns {boolean} - Success status
 */
export function removeSearchHistory(query) {
  try {
    let history = getSearchHistory();
    history = history.filter(q => q.toLowerCase() !== query.toLowerCase());
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(history));
    return true;
  } catch (error) {
    console.error('Error removing from search history:', error);
    return false;
  }
}

/**
 * Clear all search history
 * @returns {boolean} - Success status
 */
export function clearSearchHistory() {
  try {
    localStorage.removeItem(SEARCH_HISTORY_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing search history:', error);
    return false;
  }
}

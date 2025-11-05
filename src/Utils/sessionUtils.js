const AUTH_TOKEN_KEY = "auth_token";
const USER_DATA_KEY = "user_data";
const RESET_EMAIL_KEY = "reset_email";
const RESET_TOKEN_KEY = "reset_token";

export const setAuthToken = (token) => {
  if (token) {
    sessionStorage.setItem(AUTH_TOKEN_KEY, token);
  }
};

export const getAuthToken = () => {
  return sessionStorage.getItem(AUTH_TOKEN_KEY);
};

export const clearAuthToken = () => {
  sessionStorage.removeItem(AUTH_TOKEN_KEY);
  sessionStorage.removeItem(USER_DATA_KEY);
};

export const setUserData = (userData) => {
  if (userData) {
    sessionStorage.setItem(USER_DATA_KEY, JSON.stringify(userData));
  }
};

export const getUserData = () => {
  const userData = sessionStorage.getItem(USER_DATA_KEY);
  return userData ? JSON.parse(userData) : null;
};

export const clearUserData = () => {
  sessionStorage.removeItem(USER_DATA_KEY);
};

export const clearAllAuthData = () => {
  clearAuthToken();
  clearUserData();
};

export const setResetEmail = (email) => {
  if (email) {
    sessionStorage.setItem(RESET_EMAIL_KEY, email);
  }
};

export const getResetEmail = () => {
  return sessionStorage.getItem(RESET_EMAIL_KEY);
};

export const setResetToken = (token) => {
  if (token) {
    sessionStorage.setItem(RESET_TOKEN_KEY, token);
  }
};

export const getResetToken = () => {
  return sessionStorage.getItem(RESET_TOKEN_KEY);
};

export const clearResetData = () => {
  sessionStorage.removeItem(RESET_EMAIL_KEY);
  sessionStorage.removeItem(RESET_TOKEN_KEY);
};

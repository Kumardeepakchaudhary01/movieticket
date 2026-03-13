const USERS_KEY = "movie_app_users";
const CURRENT_USER_KEY = "movie_app_current_user";
const BOOKINGS_KEY = "movie_app_bookings";

// --- Users ---
export const getUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

export const saveUser = (user) => {
  const users = getUsers();
  const existing = users.find((u) => u.email === user.email);
  if (existing) {
    throw new Error("User already exists with this email.");
  }
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const updateUser = (email, updateData) => {
  let users = getUsers();
  const userIndex = users.findIndex(u => u.email === email);
  if (userIndex !== -1) {
    users[userIndex] = { ...users[userIndex], ...updateData };
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    // Also update current user if it matches
    const currentUser = getCurrentUser();
    if (currentUser?.email === email) {
      setCurrentUser(users[userIndex]);
    }
  }
};

export const authenticateUser = (email, password) => {
  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === password);
  return user || null;
};

// --- Current User (Auth State) ---
export const getCurrentUser = () => {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const setCurrentUser = (user) => {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};

// --- Bookings ---
export const getBookings = (email) => {
  const bookings = localStorage.getItem(BOOKINGS_KEY);
  const allBookings = bookings ? JSON.parse(bookings) : [];
  if (email) {
    return allBookings.filter(b => b.userEmail === email);
  }
  return allBookings;
};

export const saveBooking = (booking) => {
  const bookings = localStorage.getItem(BOOKINGS_KEY);
  const allBookings = bookings ? JSON.parse(bookings) : [];
  allBookings.push({
    ...booking,
    id: `b_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    date: new Date().toISOString()
  });
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(allBookings));
};

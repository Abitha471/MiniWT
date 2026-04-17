// Email validation utility
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password validation
export const validatePassword = (password) => {
  return password.length >= 6;
};

// Get facility by ID
export const getFacilityById = (facilitiesData, deptId, facilityId) => {
  const facilities = facilitiesData[deptId];
  if (!facilities) return null;
  return facilities.find(f => f.id === facilityId);
};

// Get department by ID
export const getDepartmentById = (departmentsData, deptId) => {
  return departmentsData.find(d => d.id === deptId);
};

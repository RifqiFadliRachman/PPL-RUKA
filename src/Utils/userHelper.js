export const getVerificationStatus = (user) => {
  if (!user || !user.role) return null;

  if (user.role.name === "Driver") {
    return user.driver_detail?.verification_status;
  }

  if (user.role.name === "Pengelola Wisata") {
    return user.tour_manager_detail?.verification_status;
  }

  return null;
};

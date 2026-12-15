/**
 * Computes up to 2 uppercase initials from a user's full name.
 */
export function getUserInitials(fullName) {
  if (!fullName || typeof fullName !== "string") {
    return "ST";
  }

  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "ST";
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

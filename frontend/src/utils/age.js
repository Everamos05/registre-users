
/**
 * Calcula la edad exacta a partir de la fecha de nacimiento
 * @param {string|Date} birthDate - fecha de nacimiento
 * @returns {number} edad en años
 */
export function calculateAge(birthDate) {
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

/**
 * Devuelve el rango de edad según la edad
 * @param {string|Date} birthDate - fecha de nacimiento
 * @returns {string} rango de edad: "0-18", "19-35", "36-60", "60+"
 */
export function calculateAgeRange(birthDate) {
  const age = calculateAge(birthDate);
  if (age <= 18) return "0-18";
  if (age <= 35) return "19-35";
  if (age <= 60) return "36-60";
  return "60+";
}

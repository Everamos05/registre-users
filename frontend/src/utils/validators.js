export function isRequired(v) {
  return v !== undefined && v !== null && String(v).trim().length > 0
}

export function isValidPhone(v) {
  return /^[0-9]{10}$/.test(String(v || ''))
}

export function isValidName(v) {
  return /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(String(v || ''))
}

export function validatePerson(p) {
  const errors = {}

  // Nombres y apellidos
  if (!isRequired(p.first_name)) errors.first_name = 'El campo nombres es obligatorio'
  else if (!isValidName(p.first_name)) errors.first_name = 'Solo se permiten letras'

  if (!isRequired(p.last_name)) errors.last_name = '*Campo obligatorio'
  else if (!isValidName(p.last_name)) errors.last_name = 'Solo se permiten letras'

  // Fecha de nacimiento
  if (!isRequired(p.birth_date)) errors.birth_date = '*Campo obligatorio'

  // Profesión
  if (!isRequired(p.profession)) errors.profession = '*Campo obligatorio'

  // Dirección
  if (!isRequired(p.address)) errors.address = '*Campo obligatorio'

  // Teléfono
  if (!isRequired(p.phone)) errors.phone = '*Campo obligatorio'
  else if (!isValidPhone(p.phone)) errors.phone = 'Solo se permiten números, máximo 10 dígitos'

  // Foto
  if (!p.photo) errors.photo = '*Campo obligatorio'

  return errors
}

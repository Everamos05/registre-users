<script setup>
import { ref, reactive } from "vue"
import { useRouter } from "vue-router"
import { personService } from "@/services/api"
import { calculateAge } from "@/utils/age"
import { PROFESSIONS } from "@/data/professions.js"
import { validatePerson } from "@/utils/validators.js"

const router = useRouter()

// Estado de los formularios
const persons = ref([
  reactive({
    first_name: "",
    last_name: "",
    birth_date: "",
    age: "",
    profession: "",
    address: "",
    phone: "",
    photo: null,
    errors: {},
  }),
])

const showSuccess = ref(false)

// Función para agregar un formulario
const addPersonForm = () => {
  persons.value.push(
    reactive({
      first_name: "",
      last_name: "",
      birth_date: "",
      age: "",
      profession: "",
      address: "",
      phone: "",
      photo: null,
      errors: {},
    })
  )
}

// Función para eliminar un formulario
const removePerson = (index) => {
  if (persons.value.length > 1) {
    persons.value.splice(index, 1)
  }
}

// Resetear formularios
const resetForm = () => {
  persons.value = [
    reactive({
      first_name: "",
      last_name: "",
      birth_date: "",
      age: "",
      profession: "",
      address: "",
      phone: "",
      photo: null,
      errors: {},
    }),
  ]
  showSuccess.value = false
}

// Actualiza la edad automáticamente
const updateAge = (person) => {
  if (person.birth_date) {
    person.age = calculateAge(person.birth_date)
  } else {
    person.age = ""
  }
}

// Guardar en backend
const savePersons = async () => {
  let allValid = true

  for (let p of persons.value) {
    const errors = validatePerson(p)
    p.errors = errors
    if (Object.keys(errors).length > 0) allValid = false
    else p.age = calculateAge(p.birth_date)
  }

  if (!allValid) return 
  try {
    for (let p of persons.value) {
      const formData = new FormData()
      formData.append("first_name", p.first_name)
      formData.append("last_name", p.last_name)
      formData.append("birth_date", p.birth_date)
      formData.append("age", p.age)
      formData.append("profession", p.profession)
      formData.append("address", p.address)
      formData.append("phone", p.phone)
      if (p.photo) formData.append("photo", p.photo)

      await personService.create(formData)
    }
    showSuccess.value = true
  } catch (err) {
    console.error(err)
    // aquí puedes mostrar un mensaje en el form si quieres
  }
}

// Redirección al Dashboard
const goToDashboard = () => {
  router.push("/dashboard")
}
</script>

<template>
  <div class="container">

    <!-- Formulario -->
    <div v-if="!showSuccess">
        <h3 class="mb-2 fw-bold">Formulario de Registro</h3>
        <p class="text-muted mb-4">Completa los datos para continuar</p>
      <div v-for="(person, index) in persons" :key="index" class="person-form">

        <!-- Botón eliminar solo si hay más de un formulario -->
        <button 
          v-if="persons.length > 1"
          type="button" 
          class="btn-remove"
          @click="removePerson(index)"
        >x</button>

        <div class="grid">
          <div>
            <label>*Nombres</label>
            <input v-model="person.first_name" type="text" placeholder="Ej: Juan Fernando" @input="person.errors = validatePerson(person)" />
            <span v-if="person.errors.first_name" class="error-text">{{ person.errors.first_name }}</span>
          </div>

          <div>
            <label>*Apellidos</label>
            <input v-model="person.last_name" type="text" placeholder="Ej: Pérez Gómez " @input="person.errors = validatePerson(person)" />
            <span v-if="person.errors.last_name" class="error-text">{{ person.errors.last_name }}</span>
          </div>

          <div>
            <label>*Fecha de nacimiento</label>
            <input type="date" v-model="person.birth_date" @change="() => { updateAge(person); person.errors = validatePerson(person) }" />
            <span v-if="person.errors.birth_date" class="error-text">{{ person.errors.birth_date }}</span>
          </div>

          <div>
            <label>*Edad</label>
            <input v-model="person.age" type="text" readonly />
          </div>

          <div>
            <label>*Profesión</label>
            <select v-model="person.profession" @change="person.errors = validatePerson(person)">
              <option value="" disabled>Selecciona una profesión</option>
              <option v-for="prof in PROFESSIONS" :key="prof" :value="prof">{{ prof }}</option>
            </select>
            <span v-if="person.errors.profession" class="error-text">{{ person.errors.profession }}</span>
          </div>

          <div>
            <label>*Dirección</label>
            <input v-model="person.address" type="text" placeholder="Av. Siempre Viva 123" @input="person.errors = validatePerson(person)" />
            <span v-if="person.errors.address" class="error-text">{{ person.errors.address }}</span>
          </div>

          <div>
            <label>*Teléfono</label>
            <input v-model="person.phone" type="tel" placeholder="0991234567" @input="person.errors = validatePerson(person)" maxlength="10" />
            <span v-if="person.errors.phone" class="error-text">{{ person.errors.phone }}</span>
          </div>

          <div>
            <label>*Foto (adjuntar archivo) </label>
            <input type="file" @change="e => { person.photo = e.target.files[0]; person.errors = validatePerson(person) }" />
            <span v-if="person.errors.photo" class="error-text">{{ person.errors.photo }}</span>
          </div>
        </div>
      </div>

      <div class="buttons">
        <button @click="addPersonForm" class="btn-secondary">
           <i class="bi bi-plus-circle me-1"></i> Agregar otra persona
        </button>
        <button @click="savePersons" class="btn-primary">
          <i class="bi bi-save me-1"></i> Guardar
        </button>
      </div>
    </div>

    <!-- Mensaje de éxito -->
    <div v-else class="alert alert-success text-center">
      <i class="bi bi-check-circle me-2"></i> ¡Registro guardado con éxito!
      <div class="mt-2">
        <button @click="resetForm" class="btn btn-secondary btn-sm me-2">Agregar otra persona</button>
        <button @click="goToDashboard" class="btn btn-primary btn-sm">Ver Dashboard</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 700px;
  margin: 0 auto;
  padding: 20px;
  background: #fff;
  border-radius: 15px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

.person-form {
  padding: 15px;
  margin-bottom: 15px;
  border: 1px solid #ddd;
  border-radius: 10px;
  background-color: #f9f9f9;
  position: relative;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

label {
  display: block;
  font-weight: 600;
  margin-bottom: 5px;
}

input, select {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-sizing: border-box;
}

input[readonly] {
  background-color: #eaeaea;
  cursor: not-allowed;
}

.buttons {
  margin-top: 10px;
  display: flex;
  gap: 10px;
}

.btn-primary {
  padding: 8px 15px;
  background-color: #2d89ff;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.btn-primary:hover {
  background-color: #1a5fcc;
}

.btn-secondary {
  padding: 8px 15px;
  background-color: #ccc;
  color: #333;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.btn-secondary:hover {
  background-color: #999;
}

.error-text {
  color: #a00;
  font-size: 0.85rem;
}

.success-box {
  padding: 15px;
  background-color: #e6f9e6;
  border: 1px solid #4caf50;
  border-radius: 10px;
  text-align: center;
}

.btn-remove {
  position: absolute;
  top: 10px;
  background-color: unset;
  right: 10px;
  border: 0px solid #ccc;
  border-radius: 23px;
  padding: 3px 8px;
  font-size: 0.85rem;
  color: #333;
  cursor: pointer;
  transition: all 0.2s;
  font-weight: 600;
}

</style>

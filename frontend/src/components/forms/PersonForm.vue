<script setup>
import { reactive, watch } from 'vue'
import { calculateAge } from '../../utils/age.js'
import { PROFESSIONS } from '../../data/professions.js'

const props = defineProps({ modelValue: { type: Object, required: true } })
const emit = defineEmits(['update:modelValue'])

const local = reactive({ ...props.modelValue, errors: {} })

watch(local, () => emit('update:modelValue', { ...local }), { deep: true })

function onBirthChange(e) {
  local.birth_date = e.target.value
  local.age = calculateAge(local.birth_date)
}

// Manejo de archivo
function onFileChange(e) {
  const f = e.target.files?.[0]
  if (f) local.photo = f
}

// Validación completa
function validateLocal() {
  const errors = {}

  // Nombres y Apellidos: solo letras y espacios
  if (!local.first_name) errors.first_name = "Nombre obligatorio"
  else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(local.first_name))
    errors.first_name = "Solo letras y espacios"

  if (!local.last_name) errors.last_name = "Apellido obligatorio"
  else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(local.last_name))
    errors.last_name = "Solo letras y espacios"

  // Fecha de nacimiento
  if (!local.birth_date) errors.birth_date = "Fecha obligatoria"
  else if (calculateAge(local.birth_date) < 0)
    errors.birth_date = "Fecha no puede ser futura"

  // Profesión
  if (!local.profession) errors.profession = "Profesión obligatoria"

  // Dirección
  if (!local.address) errors.address = "Dirección obligatoria"

  // Teléfono: exactamente 10 dígitos
  if (!local.phone) errors.phone = "Teléfono obligatorio"
  else if (!/^\d{10}$/.test(local.phone))
    errors.phone = "El teléfono debe tener exactamente 10 dígitos"

  // Foto
  if (!local.photo) errors.photo = "Foto obligatoria"

  local.errors = errors
  return Object.keys(errors).length === 0
}

// Función para enviar formulario
function saveForm() {
  if (validateLocal()) {
    // Aquí llamas a tu backend o emites el objeto
    console.log("Formulario válido:", local)
  } else {
    console.log("Errores:", local.errors)
  }
}
</script>

<template>
  <div class="p-6 bg-white border rounded-2xl shadow-md space-y-4">

    <div class="grid md:grid-cols-2 gap-4">

      <div>
        <label class="block mb-1 font-medium">Nombres</label>
        <input v-model="local.first_name" type="text" class="input" placeholder="Ej.Juan Fernando" />
        <span v-if="local.errors.first_name" class="error-text">{{ local.errors.first_name }}</span>
      </div>

      <div>
        <label class="block mb-1 font-medium">Apellidos</label>
        <input v-model="local.last_name" type="text" class="input" placeholder="Ej.Pérez Gómez" />
        <span v-if="local.errors.last_name" class="error-text">{{ local.errors.last_name }}</span>
      </div>

      <div>
        <label class="block mb-1 font-medium">Fecha de nacimiento</label>
        <input type="date" :value="local.birth_date" @change="onBirthChange" class="input" />
        <span v-if="local.errors.birth_date" class="error-text">{{ local.errors.birth_date }}</span>
      </div>

      <div>
        <label class="block mb-1 font-medium">Edad</label>
        <input type="text" :value="local.age" readonly class="input bg-gray-100 cursor-not-allowed" />
      </div>

      <div class="md:col-span-2">
        <label class="block mb-1 font-medium">Profesión</label>
        <select v-model="local.profession" class="input w-full">
          <option value="">Selecciona profesión</option>
          <option v-for="p in PROFESSIONS" :key="p" :value="p">{{ p }}</option>
        </select>
        <span v-if="local.errors.profession" class="error-text">{{ local.errors.profession }}</span>
      </div>

      <div class="md:col-span-2">
        <label class="block mb-1 font-medium">Dirección</label>
        <input v-model="local.address" type="text" class="input w-full" placeholder="Av. Siempre Viva 123" />
        <span v-if="local.errors.address" class="error-text">{{ local.errors.address }}</span>
      </div>

      <div class="md:col-span-2">
        <label class="block mb-1 font-medium">Teléfono</label>
        <input
          v-model="local.phone"
          type="tel"
          maxlength="10"
          placeholder="0991234567"
          @input="local.phone = local.phone.replace(/\D/g,'')"
        />
        <span v-if="local.errors.phone" class="error-text">{{ local.errors.phone }}</span>
      </div>

      <div class="md:col-span-2">
        <label class="block mb-1 font-medium">Foto</label>
        <input type="file" @change="onFileChange" />
        <span v-if="local.errors.photo" class="error-text">{{ local.errors.photo }}</span>
      </div>

    </div>

    <button @click="saveForm" class="btn-primary mt-3">Guardar</button>

  </div>
</template>

<style scoped>
.input {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-sizing: border-box;
}
.error-text {
  color: #a00;
  font-size: 0.85rem;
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
</style>

<template>
  <div class="container my-5">
    <div class="row shadow rounded overflow-hidden">

      <!-- Imagen izquierda -->
      <div class="col-lg-6 d-flex align-items-center justify-content-center bg-light p-4">
        <img 
          src="https://www.creative-tim.com/twcomponents/svg/secure-login-animate.svg" 
          alt="Seguridad" 
          class="img-fluid"
        />
      </div>

      <!-- Formulario derecha -->
      <div class="col-lg-6  p-4 d-flex flex-column justify-content-center">

        <!-- Formulario -->
        <PersonListForm @saved="onSaved" />

        <!-- Mensaje de éxito -->
        <div v-if="showSuccess" class="alert alert-success mt-4 text-center">
          <p class="fw-semibold mb-3">Registro exitoso</p>
          <button 
            @click="goToDashboard" 
            class="btn btn-success w-100">
            Ver Dashboard
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import PersonListForm from '@/components/forms/PersonListForm.vue'

const router = useRouter()
const showSuccess = ref(false)

const onSaved = () => showSuccess.value = true
const goToDashboard = () => router.push('/dashboard')
</script>

<style scoped>

.row {
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  border-radius: 1rem;
}
</style>

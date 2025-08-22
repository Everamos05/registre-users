<template>
  <div class="dashboard container my-4">
    <!-- Título y subtítulo -->
<div class="text-center mb-5">
  <h3 class="fw-bold">Estadísticas de Registro</h3>
  <p class="text-muted fs-6" v-if="!loading">
    Total de personas registradas: <strong>{{ personas?.length || 0 }}</strong>
  </p>
  <p class="text-secondary fs-7">
    Visualiza la distribución de las personas registradas por profesión, edad y fecha. Usa los filtros para explorar los datos según tus necesidades.
  </p>
</div>


    <!-- Filtros -->
    <div class="filters row g-3 mb-5">
      <div class="col-md-3">
        <label class="form-label fw-semibold">Profesión:</label>
        <select class="form-select" v-model="selectedProfession">
          <option value="">Todas</option>
          <option v-for="prof in professionOptions" :key="prof" :value="prof">{{ prof }}</option>
        </select>
      </div>

      <div class="col-md-3">
        <label class="form-label fw-semibold">Rango de edad:</label>
        <select class="form-select" v-model="selectedAgeRange">
          <option value="">Todos</option>
          <option value="0-18">0-18</option>
          <option value="19-35">19-35</option>
          <option value="36-60">36-60</option>
          <option value="60+">60+</option>
        </select>
      </div>

      <div class="col-md-3">
        <label class="form-label fw-semibold">Fecha inicio:</label>
        <input class="form-control" type="date" v-model="startDate" />
      </div>

      <div class="col-md-3">
        <label class="form-label fw-semibold">Fecha fin:</label>
        <input class="form-control" type="date" v-model="endDate" />
      </div>
    </div>

    <!-- Charts -->
    <div class="row g-4">
      <!-- Bar Chart -->
      <div class="col-lg-6 col-12">
        <div class="card shadow-sm p-3 bg-light rounded chart-container d-flex flex-column">
          <h5 class="card-title text-center mb-3">Personas por Profesión</h5>
          <div class="flex-grow-1 d-flex justify-content-center align-items-center">
            <Bar
              v-if="!loading && barData?.datasets?.[0]?.data?.length > 0"
              :data="barData"
              :options="barOptions"
            />
            <div v-else class="spinner-border text-primary" role="status" style="width: 3rem; height: 3rem;">
              <span class="visually-hidden">Cargando...</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Pie Chart -->
      <div class="col-lg-6 col-12">
        <div class="card shadow-sm p-3 bg-light rounded chart-container d-flex flex-column">
          <h5 class="card-title text-center mb-3">Distribución por Edad</h5>
          <div class="flex-grow-1 d-flex justify-content-center align-items-center">
            <Pie
              v-if="!loading && pieData?.datasets?.[0]?.data?.length > 0"
              :data="pieData"
              :options="pieOptions"
            />
            <div v-else class="spinner-border text-success" role="status" style="width: 3rem; height: 3rem;">
              <span class="visually-hidden">Cargando...</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Line Chart -->
      <div class="col-12">
        <div class="card shadow-sm p-3 bg-light rounded chart-container d-flex flex-column">
          <h5 class="card-title text-center mb-3">Personas Registradas por Mes</h5>
          <div class="flex-grow-1 d-flex justify-content-center align-items-center">
            <Line
              v-if="!loading && lineData?.datasets?.[0]?.data?.length > 0"
              :data="lineData"
              :options="lineOptions"
            />
            <div v-else class="spinner-border text-info" role="status" style="width: 3rem; height: 3rem;">
              <span class="visually-hidden">Cargando...</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import { Bar, Pie, Line } from "vue-chartjs";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  PointElement,
  LineElement,
  TimeScale
} from "chart.js";
import 'chartjs-adapter-date-fns';

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  PointElement,
  LineElement,
  TimeScale
);

// Reactive data
const personas = ref([]);
const loading = ref(true);

const barData = ref({ labels: [], datasets: [{ label: '', data: [] }] });
const pieData = ref({ labels: [], datasets: [{ label: '', data: [] }] });
const lineData = ref({ labels: [], datasets: [{ label: '', data: [] }] });

// Chart options
const barOptions = { responsive: true, maintainAspectRatio: false, animation: { duration: 800, easing: 'easeOutQuart' } };
const pieOptions = { responsive: true, maintainAspectRatio: false, animation: { duration: 800, easing: 'easeOutQuart' } };
const lineOptions = {
  responsive: true,
  maintainAspectRatio: false,
  animation: { duration: 800, easing: 'easeOutQuart' },
  scales: { x: { type: 'time', time: { unit: 'month' } }, y: { beginAtZero: true } }
};

// Filtros
const selectedProfession = ref('');
const selectedAgeRange = ref('');
const startDate = ref('');
const endDate = ref('');
const professionOptions = ref([]);

// Fetch personas
async function fetchPersons() {
  try {
    const res = await fetch("http://localhost:5000/api/persons");
    personas.value = await res.json();
    professionOptions.value = [...new Set(personas.value.map(p => p.profession || "Sin profesión"))];
    updateCharts();
  } catch (err) {
    console.error("Error cargando personas:", err);
  } finally {
    loading.value = false;
  }
}

// Watch filtros
watch([selectedProfession, selectedAgeRange, startDate, endDate], updateCharts);

function updateCharts() {
  let filtered = [...personas.value];

  // Filtro profesión
  if (selectedProfession.value) filtered = filtered.filter(p => p.profession === selectedProfession.value);

  // Filtro rango de edad
  if (selectedAgeRange.value) {
    const [minAge, maxAge] = selectedAgeRange.value === '60+' ? [60, Infinity] : selectedAgeRange.value.split('-').map(Number);
    filtered = filtered.filter(p => p.age >= minAge && p.age <= maxAge);
  }

  // Filtro fechas
  if (startDate.value) filtered = filtered.filter(p => new Date(p.created_at) >= new Date(startDate.value));
  if (endDate.value) filtered = filtered.filter(p => new Date(p.created_at) <= new Date(endDate.value));

  // Bar Chart
  const profCounts = {};
  filtered.forEach(p => {
    const prof = p.profession || "Sin profesión";
    profCounts[prof] = (profCounts[prof] || 0) + 1;
  });
  barData.value = {
    labels: Object.keys(profCounts),
    datasets: [{
      label: "Cantidad de Personas por Profesión",
      data: Object.values(profCounts),
      backgroundColor: "rgba(54, 162, 235, 0.5)",
      borderColor: "rgba(54, 162, 235, 1)",
      borderWidth: 1
    }]
  };

  // Pie Chart
  const ranges = { "0-18": 0, "19-35": 0, "36-60": 0, "60+": 0 };
  filtered.forEach(p => {
    if (p.age <= 18) ranges["0-18"]++;
    else if (p.age <= 35) ranges["19-35"]++;
    else if (p.age <= 60) ranges["36-60"]++;
    else ranges["60+"]++;
  });
  pieData.value = {
    labels: Object.keys(ranges),
    datasets: [{
      label: "Distribución por edad",
      data: Object.values(ranges),
      backgroundColor: ["#FF6384","#36A2EB","#FFCE56","#4BC0C0"]
    }]
  };

  // Line Chart
  const monthCounts = {};
  filtered.forEach(p => {
    const month = new Date(p.created_at).toISOString().slice(0,7);
    monthCounts[month] = (monthCounts[month] || 0) + 1;
  });
  const sortedMonths = Object.keys(monthCounts).sort();
  lineData.value = {
    labels: sortedMonths,
    datasets: [{
      label: "Personas registradas por mes",
      data: sortedMonths.map(m => monthCounts[m]),
      borderColor: "rgba(75, 192, 192, 1)",
      backgroundColor: "rgba(75, 192, 192, 0.2)",
      tension: 0.3
    }]
  };
}

onMounted(fetchPersons);
</script>

<style scoped>
.dashboard .card {
  height: 100%;
  transition: transform 0.2s, box-shadow 0.2s;
}
.dashboard .card:hover {
  transform: translateY(-4px);
  box-shadow: 0 0.5rem 1rem rgba(0,0,0,0.15);
}
.chart-container {
  width: 100%;
  height: 300px;
}
</style>

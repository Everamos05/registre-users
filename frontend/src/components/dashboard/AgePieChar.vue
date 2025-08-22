<template>
  <div class="w-full max-w-md mx-auto">
    <PieChart :chart-data="chartData" :chart-options="chartOptions" />
  </div>
</template>

<script setup>
import { PieChart } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement } from 'chart.js'
import { computed, onMounted, ref } from 'vue'
import axios from 'axios'

ChartJS.register(Title, Tooltip, Legend, ArcElement)

const chartData = ref({
  labels: ['0-18', '19-35', '36-60', '60+'],
  datasets: [
    {
      label: 'Personas por edad',
      data: [0, 0, 0, 0],
      backgroundColor: ['#f87171','#fbbf24','#34d399','#60a5fa']
    }
  ]
})

const chartOptions = {
  responsive: true,
  plugins: {
    legend: { position: 'bottom' },
    title: { display: true, text: 'Distribución por rangos de edad' }
  }
}

// Traer datos desde backend
onMounted(async () => {
  try {
    const res = await axios.get('http://localhost:5000/api/persons')
    const persons = res.data

    const counts = [0,0,0,0] // 0–18, 19–35, 36–60, 60+
    persons.forEach(p => {
      const age = p.age
      if(age <= 18) counts[0]++
      else if(age <= 35) counts[1]++
      else if(age <= 60) counts[2]++
      else counts[3]++
    })

    chartData.value.datasets[0].data = counts
  } catch (err) {
    console.error(err)
  }
})
</script>
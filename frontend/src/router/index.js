import { createRouter, createWebHistory } from "vue-router"
import RegisterView from "@/views/RegisterView.vue"
import DashboardView from "@/views/DashboardView.vue"

const routes = [
  { path: "/", component: RegisterView },
  { path: "/dashboard", component: DashboardView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router

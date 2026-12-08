import { createRouter, createWebHistory } from 'vue-router'
import PantallaBienvenida from '@/views/PantallaBienvenida.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', name: 'bienvenida', component: PantallaBienvenida },
    ],
})

export default router
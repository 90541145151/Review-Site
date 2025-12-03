import { createRouter, createWebHistory } from 'vue-router'
import ReviewList from './components/ReviewList.vue'
import ReviewDetail from './components/ReviewDetail.vue'

const routes = [
  { path: '/', component: ReviewList },
  { path: '/review/:id', component: ReviewDetail }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
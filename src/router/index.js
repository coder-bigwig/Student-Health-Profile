import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import TestView from '../views/TestView.vue'
import BmiView from '../views/BmiView.vue'
import ProfileView from '../views/ProfileView.vue'
import AdviceView from '../views/AdviceView.vue'
import HistoryView from '../views/HistoryView.vue'

// 路由按功能模块拆分，侧边栏导航和页面跳转都复用这组地址。
const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/test', name: 'test', component: TestView },
  { path: '/bmi', name: 'bmi', component: BmiView },
  { path: '/profile', name: 'profile', component: ProfileView },
  { path: '/advice', name: 'advice', component: AdviceView },
  { path: '/history', name: 'history', component: HistoryView },
]

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

import Vue from 'vue'
import Router from 'vue-router'
import Index from './app/pages/index.vue'
import LandingPage from './app/pages/LandingPage.vue'
import LandingPageVendedor from './app/pages/LandingPageVendedor.vue'
import Login from './app/pages/Login.vue'

Vue.use(Router)

export default new Router({
  mode: 'history',
  base: process.env.Base_URL,
  routes:[
    {
      path: '/',
      name: 'index',
      component: Index
    },
     {
      path: '/landingPage',
      name: 'Landing Page',
      component: LandingPage
    },
    {
      path: '/landingPageVendedor',
      name: 'Landing Page',
      component: LandingPageVendedor
    },
    {
      path: '/Login',
      name: 'login',
      component: Login
    },
  ]
})
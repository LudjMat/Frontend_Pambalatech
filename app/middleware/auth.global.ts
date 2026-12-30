export default defineNuxtRouteMiddleware((to) => {
  const { isAuthenticated, isBuyer, isSeller, isAdmin, homeByRole } = useAuth()

  const path = to.path.toLowerCase()

  if (path === '/login' || path === '/accesscode') return

  const isBuyerHome = path === '/landingpage'
  const isSellerHome = path === '/landingpageseller'
  const isSellerDashboard = path.startsWith('/dashboards/vendedor')
  const isAdminDashboard = path.startsWith('/dashboards/admin')
  const isAccountRoute = ['/profile', '/settings', '/orders'].includes(path)

  const requiresAuth =
    isBuyerHome ||
    isSellerHome ||
    isSellerDashboard ||
    isAdminDashboard ||
    isAccountRoute

  if (!isAuthenticated.value && requiresAuth) {
    return navigateTo({
      path: '/Login',
      query: { redirect: to.fullPath }
    })
  }

  if (isBuyerHome && !isBuyer.value) {
    return navigateTo(homeByRole.value)
  }

  if ((isSellerHome || isSellerDashboard) && !isSeller.value) {
    return navigateTo(homeByRole.value)
  }

  if (isAdminDashboard && !isAdmin.value) {
    return navigateTo(homeByRole.value)
  }
})

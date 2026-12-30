export function useAuth() {
  const user = useCookie('pambala_user', {
    default: () => null,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7
  })

  const pending = useState('pambala_pending_auth', () => null)

  const isAuthenticated = computed(() => Boolean(user.value?.role))
  const role = computed(() => {
    if (!user.value?.role) return 'guest'

    return normalizeRole(user.value.role)
  })
  const isBuyer = computed(() => role.value === 'comprador')
  const isSeller = computed(() => role.value === 'vendedor')
  const isAdmin = computed(() => role.value === 'admin')

  const homeByRole = computed(() => {
    if (isSeller.value) return '/LandingPageSeller'
    if (isAdmin.value) return '/dashboards/admin/AdminPage'
    return '/LandingPage'
  })

  function normalizeRole(value) {
    const normalized = String(value || '').toLowerCase()

    if (normalized === 'vendedor' || normalized === 'seller') {
      return 'vendedor'
    }

    if (normalized === 'admin' || normalized === 'administrador') {
      return 'admin'
    }

    return 'comprador'
  }

  function roleFromEmail(email) {
    const value = String(email || '').toLowerCase()

    if (value.includes('admin')) return 'admin'
    if (value.includes('vendedor') || value.includes('seller')) return 'vendedor'

    return 'comprador'
  }

  function login({ name, email, role: nextRole } = {}) {
    const normalizedRole = normalizeRole(nextRole || roleFromEmail(email))
    const defaultName =
      normalizedRole === 'vendedor'
        ? 'Vendedor PambalaTech'
        : normalizedRole === 'admin'
          ? 'Administrador PambalaTech'
          : 'Comprador PambalaTech'

    user.value = {
      id: `${normalizedRole}-1`,
      name: name || defaultName,
      email: email || '',
      role: normalizedRole
    }

    pending.value = null

    return user.value
  }

  function logout() {
    user.value = null
    pending.value = null
  }

  function setPendingAuth(data) {
    pending.value = data
  }

  function redirectToLogin(redirectPath) {
    const route = useRoute()
    const router = useRouter()
    const target = redirectPath || route?.fullPath || '/'

    return router.push({
      path: '/Login',
      query: target && target !== '/Login' ? { redirect: target } : {}
    })
  }

  function buy() {
    if (!isAuthenticated.value) {
      redirectToLogin()
      return false
    }

    return true
  }

  return {
    user,
    pending,
    isAuthenticated,
    role,
    isBuyer,
    isSeller,
    isAdmin,
    homeByRole,
    normalizeRole,
    roleFromEmail,
    login,
    logout,
    setPendingAuth,
    redirectToLogin,
    buy
  }
}

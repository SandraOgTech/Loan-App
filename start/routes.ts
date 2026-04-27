import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import User from '#models/user'
// import LoansController from '#controllers/loans/loans_controller'






router.get('/', ({ response }) => {
  return response.redirect('/dashboard')
}).as('home')

const AuthController = () => import('#controllers/Auth/auth_controller')
const DashboardController = () => import('#controllers/Dashboard/dashboard_controller')
const TransactionsController = () => import('#controllers/Finance/transactions_controller')
const BorrowerDashboardController = () => import('#controllers/borrower/dashboard_controller')
const LenderDashboardController = () => import('#controllers/lender/dashboard_controller')
const LoansController = () => import('#controllers/Loans/loans_controller')
const RepaymentsController = () => import('#controllers/repayments_controller')
const PasswordsController = () => import('#controllers/Auth/password_controller')

// Auth routes
router.get('/register', [AuthController, 'showRegister']).use(middleware.guest()).as('register')
router.post('/register', [AuthController, 'register']).use(middleware.guest())

router.get('/login', [AuthController, 'showLogin']).use(middleware.guest()).as('login')
router.post('/login', [AuthController, 'login']).use(middleware.guest())

router.post('/logout', [AuthController, 'logout']).use(middleware.auth()).as('logout')

// Dashboard route
router.get('/dashboard', [DashboardController, 'index']).use(middleware.auth()).as('dashboard')

// Transaction routes
router.get('/transactions', [TransactionsController, 'index']).use(middleware.auth()).as('transactions.index')
router.get('/transactions/create', [TransactionsController, 'create']).use(middleware.auth()).as('transactions.create')
router.post('/transactions', [TransactionsController, 'store']).use(middleware.auth()).as('transactions.store')

router.get('/transactions/:id/edit', [TransactionsController, 'edit'])
  .use(middleware.auth())
  .as('transactions.edit')

router.post('/transactions/:id', [TransactionsController, 'update'])
  .use(middleware.auth())
  .as('transactions.update')

router.post('/transactions/:id/delete', [TransactionsController, 'destroy'])
  .use(middleware.auth())
  .as('transactions.delete')

  //Borrower & Lenders Dashboard
router
  .get('/borrower/dashboard', [BorrowerDashboardController, 'index'])
  .use([middleware.auth(), middleware.role({ role: 'borrower' })])

router
  .get('/lender/dashboard', [LenderDashboardController, 'index'])
  .use([middleware.auth(), middleware.role({ role: 'lender' })])

  //loan routes
  router
  .get('/loans/create', [LoansController, 'create'])
  .use([middleware.auth(), middleware.role({ role: 'lender' })])

router
  .post('/loans', [LoansController, 'store'])
  .use([middleware.auth(), middleware.role({ role: 'lender' })])

  router //repayment
  .post('/repayments', [RepaymentsController, 'store'])
  .use([middleware.auth(), middleware.role({ role: 'borrower' })])

  // forget and reset password routes
 router.get('/forgot-password', [PasswordsController, 'showForgotForm']).as('password.forgot')
router.post('/forgot-password', [PasswordsController, 'sendResetLink'])
router.get('/reset-password/:token', [PasswordsController, 'showResetForm']).as('password.reset.form')
router.post('/reset-password/:token', [PasswordsController, 'resetPassword'])

// test Login route
router.get('/test-login', async ({ request }) => {
  try {
    const email = request.input('email')
    const password = request.input('password')

    const user = await User.verifyCredentials(email, password)
    return `login works for ${user.email}`
  } catch (error) {
    console.error(error)
    return 'login failed'
  }
})

// forceset password
router.get('/force-set-password', async ({ request }) => {
  const email = request.input('email')
  const newPassword = request.input('password')

  if (!email || !newPassword) {
    return 'missing email or password'
  }

  const user = await User.findByOrFail('email', email)
  user.password = newPassword
  await user.save()

  return `password set for ${user.email}`
})
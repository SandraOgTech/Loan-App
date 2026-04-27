import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'
import { registerValidator, loginValidator } from '#validators/auth'

export default class AuthController {
  async showRegister({ view }: HttpContext) {
    return view.render('auth/register')
  }

  async register({ request, response, session }: HttpContext) {
    try {
      console.log('RAW REQUEST:', request.all())

      const data = await request.validateUsing(registerValidator)
      console.log('REGISTER DATA:', data)

      const user = await User.create({
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        role: data.role,
      })

      console.log('CREATED USER:', user.toJSON())

      session.flash('success', 'Account created successfully. Please log in.')
      return response.redirect('/login')
    } catch (error) {
      console.error('REGISTER ERROR:', error)
      session.flash('error', 'Registration failed')
      session.flashAll()
      return response.redirect().back()
    }
  }

  async showLogin({ view }: HttpContext) {
    return view.render('auth/login')
  }

  async login({ request, auth, response, session }: HttpContext) {
    try {
      const data = await request.validateUsing(loginValidator)

      const user = await User.verifyCredentials(data.email, data.password)
      await auth.use('web').login(user)

      console.log('LOGIN ROLE:', user.role)

      if (user.role === 'lender') {
        return response.redirect('/lender/dashboard')
      }

      return response.redirect('/borrower/dashboard')
    } catch (error) {
      console.error('LOGIN ERROR:', error)
      session.flash('error', 'Invalid email or password')
      return response.redirect().back()
    }
  }

  async logout({ auth, response }: HttpContext) {
    await auth.use('web').logout()
    return response.redirect('/login')
  }
}
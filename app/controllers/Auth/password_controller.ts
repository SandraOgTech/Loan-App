import User from '#models/user'
import PasswordResetToken from '#models/password_reset_token'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import crypto from 'node:crypto'

export default class PasswordsController {
  async showForgotForm({ view }: HttpContext) {
    return view.render('auth/forgot_password')
  }

  async sendResetLink({ request, response, session }: HttpContext) {
    try {
      const email = request.input('email')

      const user = await User.findBy('email', email)

      if (!user) {
        session.flash('success', 'If an account exists, a reset link has been generated.')
        return response.redirect().back()
      }

      await PasswordResetToken.query().where('email', email).delete()

      const token = crypto.randomBytes(32).toString('hex')
      const expiresAt = DateTime.now().plus({ hours: 1 })

      await PasswordResetToken.create({
        email,
        token,
        expiresAt,
      })

      session.flash('success', `Reset link created: /reset-password/${token}`)
      return response.redirect().back()
    } catch (error) {
      console.error('SEND RESET LINK ERROR:', error)
      session.flash('error', 'Could not create reset link.')
      return response.redirect().back()
    }
  }

  async showResetForm({ params, view, response, session }: HttpContext) {
    try {
      const resetToken = await PasswordResetToken.findBy('token', params.token)

      if (!resetToken || resetToken.expiresAt < DateTime.now()) {
        session.flash('error', 'Reset link is invalid or expired.')
        return response.redirect('/forgot-password')
      }

      return view.render('auth/reset_password', { token: params.token })
    } catch (error) {
      console.error('SHOW RESET FORM ERROR:', error)
      session.flash('error', 'Could not open reset page.')
      return response.redirect('/forgot-password')
    }
  }

  async resetPassword({ params, request, response, session }: HttpContext) {
    try {
      const resetToken = await PasswordResetToken.findBy('token', params.token)

      if (!resetToken || resetToken.expiresAt < DateTime.now()) {
        session.flash('error', 'Reset link is invalid or expired.')
        return response.redirect('/forgot-password')
      }

      const password = request.input('password')
      const confirmPassword = request.input('confirmPassword')

      if (!password || password.length < 6) {
        session.flash('error', 'Password must be at least 6 characters.')
        return response.redirect().back()
      }

      if (password !== confirmPassword) {
        session.flash('error', 'Passwords do not match.')
        return response.redirect().back()
      }

      const user = await User.findByOrFail('email', resetToken.email)
      user.password = password
      await user.save()

      await resetToken.delete()

      session.flash('success', 'Password reset successfully. Please log in.')
      return response.redirect('/login')
    } catch (error) {
      console.error('RESET PASSWORD ERROR:', error)
      session.flash('error', 'Could not reset password.')
      return response.redirect('/forgot-password')
    }
  }
}
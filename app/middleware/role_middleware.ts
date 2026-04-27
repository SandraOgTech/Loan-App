import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class RoleMiddleware {
  async handle(
    { auth, response, session }: HttpContext,
    next: NextFn,
    options: { role: 'lender' | 'borrower' }
  ) {
    const user = auth.user

    if (!user) {
      session.flash('error', 'Please log in first.')
      return response.redirect('/login')
    }

    if (user.role !== options.role) {
      if (user.role === 'borrower' && options.role === 'lender') {
        session.flash('error', 'Borrowers are not allowed to access the lender dashboard.')
        return response.redirect('/borrower/dashboard')
      }

      if (user.role === 'lender' && options.role === 'borrower') {
        session.flash('error', 'Lenders are not allowed to access the borrower dashboard.')
        return response.redirect('/lender/dashboard')
      }

      session.flash('error', 'You are not authorized to access that page.')
      return response.redirect('/dashboard')
    }

    return next()
  }
}
import type { HttpContext } from '@adonisjs/core/http'

export default class DashboardController {
  async index({ auth, response }: HttpContext) {
    const user = await auth.getUserOrFail()

    if (user.role === 'lender') {
      return response.redirect('/lender/dashboard')
    }

    return response.redirect('/borrower/dashboard')
  }
}
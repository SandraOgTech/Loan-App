import Loan from '#models/loan'
import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class LoansController {
async create({ view, auth }: HttpContext) {
  const user = await auth.getUserOrFail()
  const borrowers = await User.query().where('role', 'borrower')

  return view.render('lender/create_loan', {
    user,
    borrowers,
  })
}

  async store({ request, auth, response, session }: HttpContext) {
    const user = await auth.getUserOrFail()

    const { borrower_id, amount } = request.only(['borrower_id', 'amount'])

 await Loan.create({
  lenderId: user.id,
  borrowerId: Number(borrower_id),
  amount: Number(amount),
  remainingAmount: Number(amount),
  status: 'active',
})

    session.flash('success', 'Loan created successfully')
    return response.redirect('/lender/dashboard')
  }
}
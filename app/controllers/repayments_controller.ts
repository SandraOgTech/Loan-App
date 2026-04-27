import Loan from '#models/loan'
import Repayment from '#models/repayment'
import type { HttpContext } from '@adonisjs/core/http'

export default class RepaymentsController {
  async store({ request, auth, response, session }: HttpContext) {
    try {
      const user = await auth.getUserOrFail()
      const { loan_id, amount } = request.only(['loan_id', 'amount'])

      const loan = await Loan.findOrFail(loan_id)

      if (loan.borrowerId !== user.id) {
        session.flash('error', 'You can only repay your own loans.')
        return response.redirect('/borrower/dashboard')
      }

      const repaymentAmount = Number(amount)
      const currentRemaining = Number(loan.remainingAmount)

      if (!repaymentAmount || repaymentAmount <= 0) {
        session.flash('error', 'Repayment amount must be greater than zero.')
        return response.redirect('/borrower/dashboard')
      }

      if (repaymentAmount > currentRemaining) {
        session.flash('error', 'Repayment cannot be greater than remaining loan balance.')
        return response.redirect('/borrower/dashboard')
      }

      await Repayment.create({
        loanId: loan.id,
        borrowerId: user.id,
        amount: repaymentAmount,
      })

      const newRemaining = currentRemaining - repaymentAmount

      loan.remainingAmount = newRemaining
      loan.status = newRemaining <= 0 ? 'repaid' : 'active'

      await loan.save()

      session.flash('success', 'Repayment recorded successfully.')
      return response.redirect('/borrower/dashboard')
    } catch (error) {
      console.error('REPAYMENT ERROR:', error)
      session.flash('error', 'Repayment failed. Check the server error.')
      return response.redirect('/borrower/dashboard')
    }
  }
}
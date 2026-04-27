import Loan from '#models/loan'
import Repayment from '#models/repayment'
import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class DashboardController {
  async index({ auth, view }: HttpContext) {
    const user = await auth.getUserOrFail()

    const loans = await Loan.query().where('lender_id', user.id).orderBy('created_at', 'desc')

    const borrowerIds = [...new Set(loans.map((loan) => loan.borrowerId))]

    const borrowers = borrowerIds.length ? await User.query().whereIn('id', borrowerIds) : []

    const borrowerMap: Record<number, string> = {}

    borrowers.forEach((borrower) => {
      borrowerMap[borrower.id] = borrower.fullName
    })

    const loanIds = loans.map((loan) => loan.id)

    const repayments = loanIds.length
      ? await Repayment.query().whereIn('loan_id', loanIds).orderBy('created_at', 'desc')
      : []

    const repaymentsByLoan: Record<number, Repayment[]> = {}

    repayments.forEach((repayment) => {
      if (!repaymentsByLoan[repayment.loanId]) {
        repaymentsByLoan[repayment.loanId] = []
      }
      repaymentsByLoan[repayment.loanId].push(repayment)
    })

    const loansWithProgress = loans.map((loan) => {
      const totalAmount = Number(loan.amount)
      const remainingAmount = Number(loan.remainingAmount)
      const repaidAmount = totalAmount - remainingAmount
      const progressPercent = totalAmount > 0 ? Math.round((repaidAmount / totalAmount) * 100) : 0

      return {
        id: loan.id,
        lenderId: loan.lenderId,
        borrowerId: loan.borrowerId,
        amount: loan.amount,
        remainingAmount: loan.remainingAmount,
        status: loan.status,
        createdAt: loan.createdAt,
        repaidAmount,
        progressPercent,
      }
    })

    const totalLoaned = loans.reduce((sum, l) => sum + Number(l.amount), 0)

    const totalRemaining = loans.reduce((sum, l) => sum + Number(l.remainingAmount), 0)

    const totalRepaid = totalLoaned - totalRemaining
    return view.render('lender/dashboard', {
      user,
      loans: loansWithProgress,
      borrowerMap,
      repaymentsByLoan,

      totalLoaned,
      totalRemaining,
      totalRepaid,
    })
  }
}

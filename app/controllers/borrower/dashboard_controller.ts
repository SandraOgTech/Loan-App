import Loan from '#models/loan'
import Repayment from '#models/repayment'
import Transaction from '#models/transaction'
import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class DashboardController {
  async index({ auth, view }: HttpContext) {
    const user = await auth.getUserOrFail()

    const transactions = await Transaction.query()
      .where('user_id', user.id)
      .orderBy('transaction_date', 'desc')

    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0)

    const expenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0)

    const balance = income - expenses
    const recentTransactions = transactions.slice(0, 5)

    const loans = await Loan.query()
      .where('borrower_id', user.id)
      .orderBy('created_at', 'desc')

    const lenderIds = [...new Set(loans.map((loan) => loan.lenderId))]

    const lenders = lenderIds.length
      ? await User.query().whereIn('id', lenderIds)
      : []

    const lenderMap: Record<number, string> = {}

    lenders.forEach((lender) => {
      lenderMap[lender.id] = lender.fullName
    })

    const loanIds = loans.map((loan) => loan.id)

    const repayments = loanIds.length
      ? await Repayment.query()
          .whereIn('loan_id', loanIds)
          .orderBy('created_at', 'desc')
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
      const progressPercent =
        totalAmount > 0 ? Math.round((repaidAmount / totalAmount) * 100) : 0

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

    return view.render('borrower/dashboard', {
      user,
      income,
      expenses,
      balance,
      recentTransactions,
      loans: loansWithProgress,
      repaymentsByLoan,
      lenderMap,
    })
  }
}
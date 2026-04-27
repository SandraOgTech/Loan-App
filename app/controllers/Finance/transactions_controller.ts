import Transaction from '#models/transaction'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import {
  createTransactionValidator,
  updateTransactionValidator,
} from '#validators/transaction'

export default class TransactionsController {
  async index({ auth, request, view }: HttpContext) {
    const user = await auth.getUserOrFail()
    const type = request.input('type')

    const query = Transaction.query()
      .where('user_id', user.id)
      .orderBy('transaction_date', 'desc')

    if (type && ['income', 'expense'].includes(type)) {
      query.where('type', type)
    }

    const transactions = await query

    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0)

    const expenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0)

    const balance = income - expenses

    return view.render('finance/transactions/index', {
      transactions,
      income,
      expenses,
      balance,
      selectedType: type || '',
      user,
    })
  }

  async create({ auth, view }: HttpContext) {
    const user = await auth.getUserOrFail()

    return view.render('finance/transactions/create', {
      user,
    })
  }

  async store({ request, auth, response, session }: HttpContext) {
    const user = await auth.getUserOrFail()

    const data = await request.validateUsing(createTransactionValidator)

    await Transaction.create({
      userId: user.id,
      title: data.title,
      type: data.type,
      category: data.category,
      amount: Number(data.amount),
      description: data.description || null,
      transactionDate: DateTime.fromISO(data.transactionDate),
    })

    session.flash('success', 'Transaction added successfully')
    return response.redirect('/transactions')
  }

  async edit({ params, auth, view }: HttpContext) {
    const user = await auth.getUserOrFail()

    const transaction = await Transaction.query()
      .where('id', params.id)
      .where('user_id', user.id)
      .firstOrFail()

    return view.render('finance/transactions/edit', {
      user,
      transaction,
    })
  }

  async update({ params, auth, request, response, session }: HttpContext) {
    const user = await auth.getUserOrFail()

    const transaction = await Transaction.query()
      .where('id', params.id)
      .where('user_id', user.id)
      .firstOrFail()

    const data = await request.validateUsing(updateTransactionValidator)

    transaction.title = data.title
    transaction.amount = Number(data.amount)
    transaction.type = data.type
    transaction.category = data.category
    transaction.description = data.description || null
    transaction.transactionDate = DateTime.fromISO(data.transactionDate)

    await transaction.save()

    session.flash('success', 'Transaction updated successfully')
    return response.redirect('/transactions')
  }

  async destroy({ params, auth, response, session }: HttpContext) {
    const user = await auth.getUserOrFail()

    const transaction = await Transaction.query()
      .where('id', params.id)
      .where('user_id', user.id)
      .firstOrFail()

    await transaction.delete()

    session.flash('success', 'Transaction deleted successfully')
    return response.redirect('/transactions')
  }
}
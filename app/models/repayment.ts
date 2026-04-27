import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Loan from '#models/loan'

export default class Repayment extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'loan_id' })
  declare loanId: number

  @column({ columnName: 'borrower_id' })
  declare borrowerId: number

  @column()
  declare amount: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  // ✅ FIX: relationship must be INSIDE the class
  @belongsTo(() => Loan, {
    foreignKey: 'loanId',
  })
  declare loan: BelongsTo<typeof Loan>
}
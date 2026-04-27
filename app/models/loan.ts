import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class Loan extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'lender_id' })
  declare lenderId: number

  @column({ columnName: 'borrower_id' })
  declare borrowerId: number

  @column()
  declare amount: number

  @column({ columnName: 'remaining_amount' })
  declare remainingAmount: number

  @column()
  declare status: 'pending' | 'active' | 'repaid'

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
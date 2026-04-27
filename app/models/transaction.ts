import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class Transaction extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'user_id' })
  declare userId: number

  @column()
  declare title: string

  @column()
  declare type: 'income' | 'expense'

  @column()
  declare category: string

  @column()
  declare amount: number

  @column()
  declare description: string | null

  @column.dateTime({ columnName: 'transaction_date' })
  declare transactionDate: DateTime

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
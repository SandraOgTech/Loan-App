import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'loans'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.integer('lender_id').unsigned().references('id').inTable('users').onDelete('CASCADE')
      table.integer('borrower_id').unsigned().references('id').inTable('users').onDelete('CASCADE')

      table.decimal('amount', 12, 2).notNullable()

      table.enum('status', ['pending', 'active', 'repaid']).defaultTo('pending')

      table.timestamp('created_at').nullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
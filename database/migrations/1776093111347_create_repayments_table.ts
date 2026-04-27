import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'repayments'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.integer('loan_id').unsigned().references('id').inTable('loans').onDelete('CASCADE')
      table.integer('borrower_id').unsigned().references('id').inTable('users').onDelete('CASCADE')

      table.decimal('amount', 12, 2).notNullable()

      table.timestamp('created_at').defaultTo(this.now())
      table.timestamp('updated_at').defaultTo(this.now())
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}

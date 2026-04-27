import vine from '@vinejs/vine'

export const createTransactionValidator = vine.compile(
  vine.object({
    title: vine.string().trim().minLength(1),
    amount: vine.number().positive(),
    type: vine.enum(['income', 'expense'] as const),
    category: vine.string().trim().minLength(1),
    description: vine.string().trim().optional(),
    transactionDate: vine.string().trim(),
  })
)

export const updateTransactionValidator = vine.compile(
  vine.object({
    title: vine.string().trim().minLength(1),
    amount: vine.number().positive(),
    type: vine.enum(['income', 'expense'] as const),
    category: vine.string().trim().minLength(1),
    description: vine.string().trim().optional(),
    transactionDate: vine.string().trim(),
  })
)
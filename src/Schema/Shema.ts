import * as z from 'zod'

export const LoginSchema = z.object({
    email: z.string(),
    password: z.string().min(6)
})

export type LoginInput = z.infer<typeof LoginSchema>



export const RegisterSchema = z.object({
    name: z.string().min(1),
    email: z.email(),
    password: z.string().min(6)
})

export type RegisterInput = z.infer<typeof RegisterSchema>



export const UpdateUserSchema = z.object({
    name: z.string().min(1)
})

export type UpdateUserInput = z.infer<typeof UpdateUserSchema>



export const AddFolderSchema = z.object({
    name: z.string().min(1)
})

export type AddFolderInput = z.infer<typeof AddFolderSchema>



export const EditFolderSchema = z.object({
    name: z.string().min(1)
})

export type EditFolderInput = z.infer<typeof EditFolderSchema>



export const AddContactSchema = z.object({
    name: z.string().min(1),
    phone: z.string(),
    note: z.string(),
})

export type AddContactInput = z.infer<typeof AddContactSchema>



export const EditContactSchema = z.object({
    name: z.string().min(1),
    phone: z.string(),
    note: z.string(),
})

export type EditContactInput = z.infer<typeof EditContactSchema>



export const AddDebtSchema = z.object({
    contact_id: z.string().uuid(),
    direction: z.enum(['they_owe_me', 'i_owe_them']),
    amount: z.coerce.number().positive('Amount must be positive'),
    currency: z.string().optional(),
    description: z.string().optional(),
    due_date: z.string().optional()
})

export type AddDebtInput = z.infer<typeof AddDebtSchema>
export type DebtDirection = AddDebtInput['direction']



export const EditDebtSchema = z.object({
    contact_id: z.string().uuid(),
    direction: z.enum(['they_owe_me', 'i_owe_them']),
    amount: z.coerce.number().positive('Amount must be positive'),
    currency: z.string().optional(),
    description: z.string().optional(),
    due_date: z.string().optional()
})

export type EditDebtInput = z.infer<typeof EditDebtSchema>

export type CreateDebtInput = AddDebtInput
export type UpdateDebtInput = Partial<EditDebtInput>

export type Debt = {
    id: string
    contact_id: string
    direction: DebtDirection
    amount: number
    currency?: string | null
    description?: string | null
    due_date?: string | null
    status: string
    created_at: string
}

export type DebtFilters = {
    status?: string
    contact_id?: string
    direction?: DebtDirection
}

export type Payment = {
    id: string
    amount: number
    note?: string | null
    paid_at?: string | null
    created_at?: string
}

export type CreatePaymentInput = {
    amount: number
    note?: string
    paid_at?: string
}
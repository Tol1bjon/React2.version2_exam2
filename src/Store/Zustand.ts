import { ContactsAPI, DebtsAPI, FolderAPI } from '@/API/API'
import type {
    CreateDebtInput,
    CreatePaymentInput,
    Debt,
    DebtFilters,
    Payment,
    UpdateDebtInput,
    LoginInput,
    RegisterInput,
} from '@/Schema/Shema'
import { apiClient, postAuth, postLogOut, postRegister } from '@/Utils/Token'
import { create } from 'zustand'

type Folder = {
    id: string
    name: string
    color?: string | null
}

type Contact = {
    id: string
    name: string
    phone?: string | null
    email?: string | null
    note?: string | null
    folder_id?: string | null
}

type StoreState = {
    user: { id: string; name: string; email: string; created_at: string } | null
    accessToken: string | null
    refreshToken: string | null
    folders: Folder[]
    contacts: Contact[]
    debts: Debt[]
    debtFilters: DebtFilters
    paymentsByDebtId: Record<string, Payment[]>
    LoginUser: (token: LoginInput) => Promise<void>
    RegisterUser: (token: RegisterInput) => Promise<void>
    getUser: () => Promise<void>
    LogOutUser: () => Promise<void>
    UpdateUser: (name: string) => Promise<unknown>
    getFolders: () => Promise<Folder[] | undefined>
    addFolders: (folder: { name: string; color?: string }) => Promise<void>
    editFoders: (input: { id: string; folder: { name: string; color?: string } }) => Promise<void>
    deleteFolders: (id: string | number) => Promise<void>
    getContacts: () => Promise<Contact[] | undefined>
    addContacts: (contact: object) => Promise<void>
    deleteContacts: (id: string | number) => Promise<void>
    editContacts: (input: { id: string; contact: object }) => Promise<void>
    getDebts: (filters?: DebtFilters) => Promise<Debt[]>
    getDebt: (id: string) => Promise<Debt>
    addDebts: (debt: CreateDebtInput) => Promise<Debt>
    editDebts: (input: { id: string; debt: UpdateDebtInput }) => Promise<Debt>
    deleteDebts: (id: string) => Promise<void>
    getPayments: (debtId: string) => Promise<Payment[]>
    addPayment: (input: { debtId: string; payment: CreatePaymentInput }) => Promise<Payment>
}

export const useStore = create<StoreState>()((set, get) => ({
    user: null,
    accessToken: null,
    refreshToken: null,
    folders: [],
    contacts: [],
    debts: [],
    debtFilters: {},
    paymentsByDebtId: {},
    
    LoginUser: async(token: LoginInput) => {
        try {
            const auth = await postAuth(token)
            localStorage.setItem('token', auth.accessToken)
            localStorage.setItem('refresh', auth.refreshToken)
            set({
                user: auth.user,
                accessToken: auth.accessToken,
                refreshToken: auth.refreshToken
            })
        } catch (error) {
            console.log(error)
        }
    },

    RegisterUser: async(token: RegisterInput) => {
        try {
            const auth = await postRegister(token)
            localStorage.setItem('token', auth.accessToken)
            localStorage.setItem('refresh', auth.refreshToken)
            set({
                user: auth.user,
                accessToken: auth.accessToken,
                refreshToken: auth.refreshToken
            })
        } catch (error) {
            console.log(error)
        }
    },

    getUser: async() => {
        const accessToken: any = localStorage.getItem('token')
        if (!accessToken) return
        try {
            const { data: user } = await apiClient.get('/api/users/me')
            set({ user, accessToken })
        } catch (error) {
            console.log(error)
        }
    },

    LogOutUser: async() => {
        const refreshToken = localStorage.getItem('refresh')
        try {
            await postLogOut(refreshToken)
        } catch (error) {
            console.log(error)
        } finally {
            localStorage.removeItem('token')
            localStorage.removeItem('refresh')
            set({ user: null, accessToken: null, refreshToken: null })
        }
    },

    UpdateUser: async(name: string) => {
        try {
            const { data: updatedUser } = await apiClient.patch('/api/users/me', { name })
            get().getUser()
            return updatedUser
        } catch (error) {
            console.log(error)
        }
    },




    getFolders: async() => {
        try {
            const { data } = await apiClient.get(FolderAPI)
            set({ folders: data })
            return data
        } catch (error) {
            console.log(error)
        }
    },
    
    addFolders: async(newFolder: any) => {
        try {
            await apiClient.post(FolderAPI, newFolder)
            get().getFolders()
        } catch (error) {
            console.log(error)
        }
    },

    editFoders: async({ id, folder }: any) => {
        try {
            await apiClient.patch(`${FolderAPI}/${id}`, folder)
            get().getFolders()
        } catch (error) {
            console.log(error)
        }
    },

    deleteFolders: async(id: any) => {
        try {
            await apiClient.delete(`${FolderAPI}/${id}`)
            get().getFolders()
        } catch (error) {
            console.log(error)
        }
    },




    getContacts: async() => {
        try {
            const { data } = await apiClient.get(ContactsAPI)
            set({ contacts: data })
            return data
        } catch (error) {
            console.log(error)
        }
    },

    addContacts: async(newContact: any) => {
        try {
            await apiClient.post(ContactsAPI, newContact)
            get().getContacts()
        } catch (error) {
            console.log(error)
        }
    },

    deleteContacts: async(id) => {
        try {
            await apiClient.delete(`${ContactsAPI}/${id}`)
            get().getContacts()
        } catch (error) {
            console.log(error)
        }
    },

    editContacts: async({ id, contact }: any) => {
        try {
            await apiClient.patch(`${ContactsAPI}/${id}`, contact)
            get().getContacts()
        } catch (error) {
            console.log(error)
        }
    },




    getDebts: async(filters = {}) => {
        try {
            const { data } = await apiClient.get<Debt[]>(DebtsAPI, { params: filters })
            set({ debts: data, debtFilters: filters })
            return data
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    getDebt: async(id) => {
        try {
            const { data } = await apiClient.get<Debt>(`${DebtsAPI}/${id}`)
            await get().getDebts(get().debtFilters)
            return data
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    addDebts: async(debt) => {
        try {
            const { data } = await apiClient.post<Debt>(DebtsAPI, debt)
            await get().getDebts(get().debtFilters)
            return data
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    editDebts: async({ id, debt }) => {
        try {
            const { data } = await apiClient.patch<Debt>(`${DebtsAPI}/${id}`, debt)
            await get().getDebts(get().debtFilters)
            return data
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    deleteDebts: async(id) => {
        try {
            await apiClient.delete(`${DebtsAPI}/${id}`)
            await get().getDebts(get().debtFilters)
            
        } catch (error) {
            console.log(error)
        }
    },

    getPayments: async(debtId) => {
        const { data } = await apiClient.get<Payment[]>(`${DebtsAPI}/${debtId}/payments`)
        set((state) => ({
            paymentsByDebtId: {
                ...state.paymentsByDebtId,
                [debtId]: data,
            },
        }))
        return data
    },

    addPayment: async({ debtId, payment }) => {
        const { data } = await apiClient.post<Payment>(`${DebtsAPI}/${debtId}/payments`, payment)
        await Promise.all([
            get().getPayments(debtId),
            get().getDebts(get().debtFilters),
        ])
        return data
    },
}))
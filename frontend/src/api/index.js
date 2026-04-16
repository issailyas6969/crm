import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
})

// ── LEADS ────────────────────────────────────────────
export const getLeads       = ()      => api.get('/leads/')
export const createLead     = (data)  => api.post('/leads/', data)
export const updateLead     = (id, d) => api.put(`/leads/${id}`, d)
export const deleteLead     = (id)    => api.delete(`/leads/${id}`)

// ── CLIENTS ──────────────────────────────────────────
export const getClients     = ()      => api.get('/clients/')
export const createClient   = (data)  => api.post('/clients/', data)
export const deleteClient   = (id)    => api.delete(`/clients/${id}`)

// ── CAMPAIGNS ────────────────────────────────────────
export const getCampaigns   = ()      => api.get('/campaigns/')
export const createCampaign = (data)  => api.post('/campaigns/', data)
export const deleteCampaign = (id)    => api.delete(`/campaigns/${id}`)

// ── CUSTOMERS ────────────────────────────────────────
export const getCustomers   = ()      => api.get('/customers/')
export const createCustomer = (data)  => api.post('/customers/', data)

// ── ORDERS ───────────────────────────────────────────
export const getOrders      = ()      => api.get('/orders/')
export const createOrder    = (data)  => api.post('/orders/', data)

// ── TASKS ────────────────────────────────────────────
export const getTasks       = ()      => api.get('/tasks/')
export const createTask     = (data)  => api.post('/tasks/', data)
export const updateTask     = (id, d) => api.put(`/tasks/${id}`, d)
export const deleteTask     = (id)    => api.delete(`/tasks/${id}`)
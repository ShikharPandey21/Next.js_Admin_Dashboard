export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  gender: string
  phone: string
  company?: {
    name: string
  }
}
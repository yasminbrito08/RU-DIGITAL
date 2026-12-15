export type EnrollmentStatus =
  | 'ACTIVE'
  | 'SUSPENDED'
  | 'CLOSED'

export interface CreateStudentRequest {
  login: string
  password: string
  registrationNumber: string
  name: string
  cpf: string
  course: string
  classGroup: string
  shift: string
  enrollmentStatus: EnrollmentStatus
  qrCode?: string | null
}

export interface CreateStudentResponse {
  studentId: string
}
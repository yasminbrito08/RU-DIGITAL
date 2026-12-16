import { apiRequest } from './api'

import type {
    CreateStudentRequest,
    CreateStudentResponse,
} from '../types/student'

async function createStudent(
    data: CreateStudentRequest,
): Promise<CreateStudentResponse> {
    return apiRequest<CreateStudentResponse>('/students', {
        method: 'POST',
        body: JSON.stringify(data),
    })
}

export const studentService = {
    createStudent,
}
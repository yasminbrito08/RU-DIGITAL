import { useState } from 'react'
import Card from '../../../components/ui/Card'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import type {
    CreateStudentRequest,
    EnrollmentStatus,
} from '../../../types/student'

function Students() {
    const [form, setForm] = useState<CreateStudentRequest>({
        login: '',
        password: '',
        registrationNumber: '',
        name: '',
        cpf: '',
        course: '',
        classGroup: '',
        shift: '',
        enrollmentStatus: 'ACTIVE',
        qrCode: '',
    })

    function updateField<K extends keyof CreateStudentRequest>(
        field: K,
        value: CreateStudentRequest[K]
    ) {
        setForm(previous => ({
            ...previous,
            [field]: value,
        }))
    }
    const isFormValid =
        form.name.trim() !== '' &&
        form.registrationNumber.trim() !== '' &&
        form.cpf.trim() !== '' &&
        form.course.trim() !== '' &&
        form.classGroup.trim() !== '' &&
        form.shift.trim() !== '' &&
        form.login.trim() !== '' &&
        form.password.length >= 6 &&
        form.password.trim() !== '' &&
        ['ACTIVE', 'SUSPENDED', 'CLOSED'].includes(
            form.enrollmentStatus
        )
    return (
        <div className="space-y-4">
            <div>
                <h1 className="text-2xl font-bold">
                    Cadastro de alunos
                </h1>

                <p className="text-sm text-app-muted">
                    Cadastre estudantes no RU Digital.
                </p>
            </div>

            <Card title="Dados do aluno">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Input
                        label="Nome completo"
                        name="name"
                        placeholder="Digite o nome do aluno"
                        value={form.name}
                        onChange={e =>
                            updateField('name', e.target.value)
                        }
                        required
                    />

                    <Input
                        label="Matrícula"
                        name="registrationNumber"
                        placeholder="Digite a matrícula"
                        value={form.registrationNumber}
                        onChange={e =>
                            updateField('registrationNumber', e.target.value)
                        }
                        required
                    />

                    <Input
                        label="CPF"
                        name="cpf"
                        placeholder="Digite o CPF"
                        value={form.cpf}
                        onChange={e =>
                            updateField('cpf', e.target.value)
                        }
                        required
                    />

                    <Input
                        label="Curso"
                        name="course"
                        placeholder="Digite o curso"
                        value={form.course}
                        onChange={e =>
                            updateField('course', e.target.value)
                        }
                        required
                    />

                    <Input
                        label="Turma"
                        name="classGroup"
                        placeholder="Digite a turma"
                        value={form.classGroup}
                        onChange={e =>
                            updateField('classGroup', e.target.value)
                        }
                        required
                    />

                    <Input
                        label="Turno"
                        name="shift"
                        placeholder="Digite o turno"
                        value={form.shift}
                        onChange={e =>
                            updateField('shift', e.target.value)
                        }
                        required
                    />

                    <div className="space-y-1">
                        <label
                            htmlFor="enrollmentStatus"
                            className="block text-sm font-medium"
                        >
                            Situação da matrícula
                        </label>

                        <select
                            id="enrollmentStatus"
                            name="enrollmentStatus"
                            value={form.enrollmentStatus}
                            onChange={e =>
                                updateField(
                                    'enrollmentStatus',
                                    e.target.value as EnrollmentStatus
                                )
                            }
                            required
                            className="w-full rounded-lg border border-app-border bg-white px-4 py-3 outline-none focus:border-employee-primary"
                        >
                            <option value="ACTIVE">Ativa</option>
                            <option value="SUSPENDED">Suspensa</option>
                            <option value="CLOSED">Encerrada</option>
                        </select>
                    </div>

                    <Input
                        label="QR Code (opcional)"
                        name="qrCode"
                        placeholder="Digite o código, se disponível"
                        value={form.qrCode ?? ''}
                        onChange={e =>
                            updateField('qrCode', e.target.value)
                        }
                    />
                </div>
            </Card>

            <Card title="Dados de acesso">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Input
                        label="Login"
                        name="login"
                        placeholder="Digite o login"
                        value={form.login}
                        onChange={e =>
                            updateField('login', e.target.value)
                        }
                        required
                    />

                    <Input
                        label="Senha"
                        name="password"
                        type="password"
                        placeholder="Mínimo de 6 caracteres"
                        value={form.password}
                        onChange={e =>
                            updateField('password', e.target.value)
                        }
                        minLength={6}
                        required
                    />
                </div>
            </Card>

            <Button className="w-full" disabled={!isFormValid}>
                Cadastrar aluno
            </Button>
        </div>
    )
}

export default Students
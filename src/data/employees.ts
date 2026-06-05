import raw from './data.json'
import type { EmployeeRecord, EmployeeRow } from '../types/employee'

const dataset = raw as { employees: EmployeeRecord[] }

export const EMPLOYEE_COUNT = dataset.employees.length

export function getEmployeeRows(): EmployeeRow[] {
  return dataset.employees.map((e) => ({
    ...e,
    fullName: `${e.firstName} ${e.lastName}`.trim(),
    skillsText: e.skills.join(', '),
  }))
}

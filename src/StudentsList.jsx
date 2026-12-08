import React from "react"
import StudentCard from "./StudentCard"

export default function StudentsList({ students }) {
  return <ol className="studentsList">
    {students.map((student) => <StudentCard key={student.id} student={student} />)}
  </ol>
}
import React from "react"
import { useState } from "react"
import students from "./students"
import StudentsList from "./StudentsList"

export default function App() {
  const [query, setQuery] = useState("")
  const found = students.filter(s =>
    (s.firstName + " " + s.lastName).toLowerCase().includes(query)
  )

  function search(event) {
    event.preventDefault()
    setQuery(event.target.elements.student.value.trim().toLowerCase())
  }

  return <>
    <h1>Список студентов</h1>
    <form onSubmit={search}>
      <label>Имя или фамилия <input name="student" type="search" /></label>
      <button>Найти</button>
    </form>
    <a href="about.html">О сайте</a>
    {found.length ? <StudentsList students={found} /> : <p>Ничего не найдено</p>}
  </>
}

import { useState } from 'react'
import './App.css'

function App() {
  const [languages, setlanguages] = useState(['HTML', 'CSS', 'JavaScript', 'React', 'NodeJS', 'ExpressJS', 'MongoDB'])
  const [student,setstudent] = useState({
    name:'navya',
    age: 20,
    course: 'ECE',
    university: 'RCE',
    cgpa: 8.5,
  })
  return (
    <>
    <div className="container1">
      <h1>Programming languages</h1>
      <div className="box">
        {
          languages.map((val)=>{
            return (
              <p>{val}</p>
            )
          })
        }
      </div>
    </div>
    <div className="container2">
      <h2>Student Details</h2>
      <div className="box1">
        <label>Name</label>
        <value>{student.name}</value>
      </div>
      <div className="box1">
        <label>Age</label>
        <value>{student.age}</value>
      </div>
      <div className="box1">
        <label>Course</label>
        <value>{student.course}</value>
      </div>
      <div className="box1">
        <label>University</label>
        <value>{student.university}</value>
      </div>
      <div className="box1">
        <label>CGPA</label>
        <value>{student.cgpa}</value>
      </div>
    </div>
    <div>
      
    </div>
    </>
  )
}

export default App
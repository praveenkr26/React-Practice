import React from 'react'

const Object = () => {

 const students = [
  {
    id: 1,
    name: "Praveen",
    age: 24,
    course: "React"
  },
  {
    id: 2,
    name: "Rahul",
    age: 22,
    course: "Node.js"
  },
  {
    id: 3,
    name: "Aman",
    age: 23,
    course: "MongoDB"
  }
];


  return (
    <>
    <h1>loop on <span>Object</span></h1>
    <table>
    <tr >
      <th>S.N</th>
      <th>Name</th>
      <th>Age</th>
      <th>Course</th>
    </tr>
    {students.map((item,index)=>{
      return <>
      <tr>
        <td>{item.id} </td>
        <td>{item.name} </td>
        <td>{item.age} </td>
        <td>{item.course} </td>
      </tr>
      </>
    })}
    </table>
    <hr />
    </>
  )
}

export default Object
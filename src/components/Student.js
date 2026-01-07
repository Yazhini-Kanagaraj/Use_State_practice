import React from 'react'

function Student(props) {
  return (
    <>
    <p>Name: {props.name}</p>
    <p>Course: {props.course}</p>
    <p>Grade: {props.grade}</p>
    </>
  )
}

export default Student 
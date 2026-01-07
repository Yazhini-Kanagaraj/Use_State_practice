import React from 'react'
import Student from './components/Student.js';
import Counter from './components/Counter.js';
import Login from './components/Login.js';
import Notification from './components/Notification.js';
import Toggle from './components/Toggle.js';
import ThemeToggle from './components/ThemeToggle.js';
import List from './components/List.js';
import Form from './components/Form.js';


function App() {
  return (
    <>
    <Student name="yazhini" 
      course="cse" grade="A" />
      <Student name="lavender" 
      course="cse" grade="o" /> 
     <Notification/>
    <Counter/> 
    <Login/>
    <Toggle/> 
    <Form/>
   <ThemeToggle/>
    <List/>
    </>
  );
}

export default App;

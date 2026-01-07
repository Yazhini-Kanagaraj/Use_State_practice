import React from 'react'

function List() {
    const persons=["yazhini","Eleanor","Murakami","Thakali","Lizy Bennet"];
  return (
    <div>
        <ul>
            {persons.map((person,index)=>(
                <li key={index}>{person}
                </li>        
                 ))}
            </ul>
    </div>
  )
}

export default List
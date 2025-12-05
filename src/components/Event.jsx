import React from 'react'

const Event = () => {
  const handleClick = () => {
   console.log("Button clicked!");
   alert("Button clicked!");
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted!");
    alert("Form submitted!");
  }

  return (
    <div>
       <button onClick={handleClick}> Click Me</button>
       <form onSubmit={handleSubmit}></form>
       <form action=""><input type="text" placeholder='enter ur text'
       onChange={(e)=>{
        console.log("Input changed:", e.target.value);
       }}/></form>
       <button type='submit'>Submit</button>
    </div>
  )
}

export default Event

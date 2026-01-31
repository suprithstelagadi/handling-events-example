import { useState } from 'react'
 

import './App.css'

function App() {

  const[name,setname]   = useState("ram")

  const[mail,setmail] = useState()

  const [form,setform] =useState(   {  mail:" ", phone:" "}  )


  const HandleClick=()=>{
    alert("handeling events")
  }
   const HandleMouseOver =()=>{
    alert("i am handling  mouse-over   u are houring on red divvv")
   }

  const handlename =(event)=>{
    setname(event.target.value)
  }

  const handlemail =(e)=>{
   setmail(e.target.value)
  }



   const handle =(e)=>{
  setform(   {...form,[e.target.name]:e.target.value}    )
  console.log(form)
  }


  return (
    <>
      <div className="button">
        <button onClick={HandleClick}>  click me</button>
      </div>

      <div className="red"  onMouseOver={HandleMouseOver}>i am a red div
      </div>

      <input type="text" value={name} onChange={handlename}></input>
      
      <input type="text" value={mail} onChange={handlemail}></input>


      <input type='text'    name="mail"       value={form.mail} onChange={handle}></input>
      <input type='text'    name="phone"      value={form.phone} onChange={handle}></input>
    </>
  )
}

export default App
/**Why Event Handling is used?

👉 Event handling is used to respond to user actions. */
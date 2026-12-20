

import {useState} from "react"
import Model from "./Model"

function B_app_Model() {

  const [open , setOpen] = useState(false)

  return (
    <div className="p-5">
      <h1>App component</h1>

      <button onClick = {() => setOpen(true)}> Open Model</button>

     <Model isOpen = {open} onClose = {() => setOpen(false)}>

      <h2>Hello from Model</h2>
      <p>This is the simple Model component without context</p>

     </Model>

    </div>
  )
}

export default B_app_Model
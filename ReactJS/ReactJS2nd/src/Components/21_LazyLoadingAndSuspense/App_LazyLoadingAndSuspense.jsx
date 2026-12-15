
import B_Post from "./B_Post"
import {useState} from "react"


function App_LazyLoadingAndSuspense() {

    const [show , setShow] = useState(false);

  return (
    <div className="w-100 h-170 mx-35 mt-12 flex flex-col items-center justify-center rounded-2xl border border-amber-400">

        <button onClick={() => setShow(true)} >Show Posts</button>
        {show && (<B_Post />)}

    </div>
  )
}

export default App_LazyLoadingAndSuspense
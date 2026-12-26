
import B_Form from "./B_Form"


function App_ReactHookForm() {

  return (

    <div div className="w-100 h-190 mx-35 mt-12 flex flex-col items-center justify-center rounded-2xl border border-amber-400">
      <p className="text-3xl font-bold text-amber-400" >react-hook-form</p>
      <p>Use:- install from npm website and import  </p>
       <p> import  useForm  from 'react-hook-form'; </p>
        <p>  import DevTool from '@hookform/devtools'; then use</p>
        <br />

        <B_Form />

    </div>
  )
}

export default App_ReactHookForm
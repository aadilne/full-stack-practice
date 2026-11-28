
import useCustom from "./CustomHook/useCustom"  // yaha pr Custom hook import kr rhe hai

function A_ToggleTest() {

    const [isopen , toggleOpen] = useCustom(); // kyu ki miane custon hook bna rkha hai folder ke andr
    const [show , setShow] = useCustom();

  return (
    <div>
        <button onClick={toggleOpen}>Toggle btn 1</button>
         {isopen && <p> Toggle text 1 show </p> }

        <button onClick={setShow}>Toggle btn 2</button>
        {show && <p>Show text 2 show</p>}

    </div>
  )
}

export default A_ToggleTest
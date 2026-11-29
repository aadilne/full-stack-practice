
import B_UseLayoutEffect from "./B_UseLayoutEffect"
import C_UseLayoutEffect from "./C_UseLayoutEffect"

function App_UseLayoutEffect() {
  return (
    <div className="w-100 h-70 mx-35 mt-12 flex flex-col items-center justify-center rounded-2xl border border-amber-400">
        <p >useLayoutEffect Practice</p>

        <B_UseLayoutEffect />

        <C_UseLayoutEffect />

    </div>
  )
}

export default App_UseLayoutEffect
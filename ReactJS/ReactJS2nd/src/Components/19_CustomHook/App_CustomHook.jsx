
import A_ToggleTest from "./A_ToggleTest"

import B_UserApi from "./B_UserApi"

function App_CustomHook() {
  return (
    <div className="w-100 h-90 mx-35 mt-12 flex flex-col items-center justify-center rounded-2xl border border-amber-400">
        <p>Custom Hook Practice</p>

        <A_ToggleTest />

        <B_UserApi />
    </div>
  )
}

export default App_CustomHook
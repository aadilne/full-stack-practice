

import {useState , lazy , Suspense} from "react"

//import B_Post from "./B_Post"

const Post = lazy(() => import("./B_Post"))

function App_LazyLoadingAndSuspense() {

    const [show , setShow] = useState(false);

  return (
    <div className="w-100 h-172 mx-35 mt-12 flex flex-col items-center justify-center rounded-2xl border border-amber-400">

        <button onClick={() => setShow(true)} >Show Posts</button>
        {show && (
          <Suspense fallback={<div>Loading...</div>}>
            <Post />
          </Suspense>
        )}

    </div>
  )
}

export default App_LazyLoadingAndSuspense
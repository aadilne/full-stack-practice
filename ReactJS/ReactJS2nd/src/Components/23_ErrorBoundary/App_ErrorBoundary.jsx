
import B_UserProfile from './B_UserProfile'
import A_ErrorBoundary from './A_ErrorBoundary'

function App_ErrorBoundary() {

    const user = {name : "Aadil Nezam" , age : 24 , address: "Ara"}

    const user1= null;

  return (

    <div className="w-100 h-100 mx-35 mt-12 flex flex-col items-center justify-center rounded-2xl border border-amber-400">
        <p className ="text-3xl font-bold text-amber-400">Error Boundary Example</p>
        <A_ErrorBoundary>
            <B_UserProfile user = {user} />
        </A_ErrorBoundary>

        <div  className = "mt-5 bg-red-500 text-black border border-red-400 p-5">
        <A_ErrorBoundary fallback = {<h1>Error in user Profile</h1>}>
            <B_UserProfile user = {user1} />
        </A_ErrorBoundary>
        </div>
    </div>


  )
}

export default App_ErrorBoundary
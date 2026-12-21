
import B_UserProfile from './B_UserProfile'

function App_ErrorBoundary() {

    const user = {name : "Aadil Nezam" , age : 24 , address: "Ara"}

    const user1= null;

  return (

    <div>
      <B_UserProfile user = {user} />
      <B_UserProfile user = {user1} />
    </div>


  )
}

export default App_ErrorBoundary
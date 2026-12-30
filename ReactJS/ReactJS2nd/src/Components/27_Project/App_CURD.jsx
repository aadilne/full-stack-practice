import {BrowserRouter , Routes ,  Route} from "react-router-dom"
import AddEditUser from "./pages/AddEditUser";
import UsersList from "./pages/UsersList";



function App_CURD() {

  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<UsersList />}/>
        <Route path="/add" element={<UsersList />} />
        <Route path="/edit/:id" element={<AddEditUser />} />
      </Routes>
      </BrowserRouter>

    </div>
  )
}

export default App_CURD
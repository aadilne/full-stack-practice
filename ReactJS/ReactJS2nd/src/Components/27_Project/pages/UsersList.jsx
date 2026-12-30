
import { useEffect , useState } from "react";
import api from "../api/axios";

function UsersList() {

  const [users , setUsers] = useState([])

  const fetchData = async () => {
    const res = await api.get("/users")  // it's user is db.json component name in root folder
    console.log(res);
    setUsers(res.data)    // data word is key jo res me se data nikal kr dega
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (

    <div>
      <p>User CURD</p>

    </div>
  )
}

export default UsersList
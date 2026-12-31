
import { useEffect , useState } from "react";
import api from "../api/axios";


import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
        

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

        <div className="card">
            <DataTable value={users} 
            showGridlines 
            >
                <Column field="id" header="id"></Column>
                <Column field="name" header="Nanameme"></Column>
                <Column field="username" header="username"></Column>
                <Column field="email" header="email"></Column>
            </DataTable>
        </div>
        
    </div>
  )
}

export default UsersList


import { useState , useEffect } from "react"

function B_Post() {
    const [data , setData] = useState([])

    useEffect(() => {
        const fetchData =  async () =>{

            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await response.json();
             setData(data)
        }
        fetchData();
    } ,[])


  return (
    <div>
        <p>Post Component</p>

        <ul>
            {
                data.map(item => (
                    <li key={item.id}>
                        <h3>{item.name}</h3>
                        <p>{item.email}</p>
                    </li>
                ))
            }
        </ul>
    </div>
    
  )
}

export default B_Post
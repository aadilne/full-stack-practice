import useFetch from './CustomHook/useFetch'; // yaha pr Custom hook import kr rhe hai

function B_UserApi() {
    const {data , error , loading} = useFetch("https://jsonplaceholder.typicode.com/users"); // yaha pr Custom hook call kr rhe hai
   if(loading) return <h1>Loading...</h1>
   if(error) return <h1>Error occurred</h1>
  return (
    <div>
        <h1>User Api</h1>
        {
            data.map((user) =>(
                <li key={user.id}> {user.name} </li>

            ))
        }

    </div>
  )
}

export default B_UserApi
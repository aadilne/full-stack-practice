


function B_UserProfile({user}) {

    const name = user.name;
    const age = user.age;
    const add = user.address;

  return (
    <div>
        <h1>User Profile</h1>
        <p>user Name :{name}</p>
        <p> user Age : {age}</p>
        <p>user Address :{add}</p>

    </div>
  )
}

export default B_UserProfile
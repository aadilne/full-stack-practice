


function D_PostList({data}) {

  return (
  
        <ul>
             {data.map( post => (

            <li key = {post.id} > {post.title}</li>
        ))}
        </ul>
       
    )
}

export default D_PostList

import D_HOC from "./D_HOC";
import D_PostList from "./D_PostList";

const PostListWithData = D_HOC(D_PostList , "https://jsonplaceholder.typicode.com/posts")

function D_PostListWithData() {
  return (
    <div>
      <PostListWithData />
    </div>
  ) 
}

export default D_PostListWithData
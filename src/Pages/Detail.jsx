// import { useParams } from "react-router-dom";
// import { useSelector } from "react-redux";

// function Detail() {
//   const { id } = useParams();
//   const post = useSelector((state) =>
//     state.posts.data.find((p) => p.id === Number(id))
//   );

//   if (!post) return <p>Loading...</p>;

//   return (
//     <div className="detail">
//       <img src={`https://picsum.photos/400?random=${post.id}`} />
//       <h2>{post.title}</h2>
//       <p>{post.body}</p>
//       <p><b>User ID:</b> {post.userId}</p>
//     </div>
//   );
// }

// export default Detail;



import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

function Detail() {
  const { id } = useParams();

  const { list, loading, error } = useSelector((state) => state.posts);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  // 🔥 SAFETY CHECK
  const post = list?.find((p) => p.id === Number(id));

  if (!post) return <h2>Post not found</h2>;

  return (
    <div className="detail">
      <img src={`https://picsum.photos/400?random=${post.id}`} />
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <p>
        <strong>User ID:</strong> {post.userId}
      </p>
    </div>
  );
}

export default Detail;

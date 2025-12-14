import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../redux/PostSlice";
import { useNavigate } from "react-router-dom";
import Loader from "./Loader";

function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { list, loading, error } = useSelector((state) => state.posts);

// if (loading) return <Loader />;
// if (error) return <h2>{error}</h2>;


  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  if (loading) return <Loader />;
  if (error) return <h3>{error}</h3>;

  return (
    <div className="grid">
      {list.map((post) => (
        <div
          key={post.id}
          className="card"
          onClick={() => navigate(`/item/${post.id}`)}
        >
          <img src={`https://picsum.photos/200?random=${post.id}`} />
          <h3>{post.title.slice(0, 30)}...</h3>
          <p>{post.body.slice(0, 80)}...</p>
          <span className="read-more">Read More...</span>
        </div>
      ))}
    </div>
  );
}

export default Home;

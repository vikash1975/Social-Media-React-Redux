import { useNavigate } from "react-router-dom";
function Postcard({posts}){
    const navigate=useNavigate();
    return(
        <div className="card" onClick={()=>navigate(`/item/${post.id}`)}>
            <img src={`https://picsum.photos/200?random=${post.id}`} />
            <h3>{post.title.slice(0,30)}...</h3>
            <p>{post.body.slice(0,60)}
                <span className="read-more">Read More...</span>
            </p>
        </div>
    )
}

export default Postcard;
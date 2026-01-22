import { useNavigate, useParams } from "react-router-dom";
import useFetchAuthorized from "./useFetchAuthorized";
import { fetchData } from "./api";

const MyBlogDetails = () => {
  const { id } = useParams();
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  // Use relative endpoint with authorized fetch
  const { data: myBlog, isPending, error } = useFetchAuthorized(`/api/myblogs/${id}`, token);

  const handleDeleteMyBlog = async () => {
    try {
      await fetchData(`/api/myblogs/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      console.log("Blog Deleted Successfully!");
      navigate('/myblogs');
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleUpdateMyBlog = () => {
    navigate(`/updatemyblog/${id}`);
  };

  const handleBackRedirection = () => {
    navigate('/myblogs');
  };

  return (
    <div className="myblog-details">
      {error && <div>{error}</div>}
      {isPending && <div>Loading...</div>}
      {myBlog && (
        <article>
          <h2>{myBlog.title}</h2>
          <p>Written By {myBlog.author}</p>
          <div>{myBlog.body}</div>
          <button onClick={handleUpdateMyBlog}>Edit</button>
          <button onClick={handleDeleteMyBlog}>Delete</button>
          <button onClick={handleBackRedirection}>Back</button>
        </article>
      )}
    </div>
  );
};

export default MyBlogDetails;

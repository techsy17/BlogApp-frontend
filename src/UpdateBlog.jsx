import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchData } from "./api";

const UpdateBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [author, setAuthor] = useState('');
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const getBlogData = async () => {
      try {
        const data = await fetchData(`/api/blogs/${id}`, {
          method: 'GET',
          headers: { "Authorization": `Bearer ${token}` }
        });
        setTitle(data.title);
        setBody(data.body);
        setAuthor(data.author);
      } catch (err) {
        setError(err.message);
      }
    };

    getBlogData();
  }, [id, token]);

  const handleUpdate = async () => {
    setIsPending(true);
    setError('');
    const blog = { title, body, author };

    try {
      const updated = await fetchData(`/api/blogs/${id}`, {
        method: 'PUT',
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(blog)
      });

      console.log("Blog Updated:", updated);
      setIsPending(false);
      navigate(`/blogs/${id}`); 
    } catch (err) {
      setError(err.message);
      setIsPending(false);
    }
  };

  return (
    <div className="updateblog">
      <h2>Update a Blog</h2>

      {error && <p style={{color:'red'}}>{error}</p>}
      {isPending && <p>Updating...</p>}

      <label>Blog Title:</label>
      <input type="text" required value={title} onChange={e => setTitle(e.target.value)} />

      <label>Blog Body:</label>
      <textarea required value={body} onChange={e => setBody(e.target.value)}></textarea>

      <label>Blog Author:</label>
      <input type="text" required value={author} onChange={e => setAuthor(e.target.value)} />

      <button onClick={handleUpdate}>Update Blog</button>
    </div>
  );
};

export default UpdateBlog;

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchData } from "./api";

const UpdateMyBlog = () => {

    const { id } = useParams();
    const token = localStorage.getItem('token');
    const navigate = useNavigate();

    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [author, setAuthor] = useState('');
    const [isPending, setIsPending] = useState(true);
    const [error, setError] = useState();

    const handleUpdateMyBlog = (e) => {
        e.preventDefault();
        const myBlog = { title, body, author };
        fetchData('/api/myblogs/' + id, {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(myBlog)
        })
            .then(() => {
                console.log("My Blog Updated Successfully");
                navigate('/myblogs')
                console.log(myBlog);
            })
            .catch(error => {
                setError(error);
                console.log(error.message);
            })
    }

    const getMyBlog = async () => {
        try {
            const data = await fetchData('/api/myblogs/' + id, {
                method: 'GET',
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                }
            });
            setTitle(data.title);
            setBody(data.body);
            setAuthor(data.author);
        } catch (error) {
            setError(error.messgae);
            console.error(error);
        }

        useEffect(() => {
            getMyBlog()
        }, [id])

        return (
            <div className="updatemyblog">
                <h2>Update My Blog</h2>

                <label>Blog Title: </label>
                <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} />

                <label>Blog Body: </label>
                <input type="text" required value={body} onChange={(e) => setBody(e.target.value)} />

                <label>Blog Author: </label>
                <input type="text" required value={author} onChange={(e) => setAuthor(e.target.value)} />

                <button onClick={handleUpdateMyBlog}>Update Blog</button>
            </div>
        )
    }
}
    export default UpdateMyBlog;
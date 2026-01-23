// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const AddBlog = () => {

//     const [title, setTitle] = useState();
//     const [body, setBody] = useState();
//     const [author, setAuthor] = useState();
//     const [isPending, setIsPending] = useState(false);
//     const [error, setError] = useState();
//     const navigateRedirect = useNavigate();

//     const token = localStorage.getItem('token');
//     // console.log(token);


//     const handleAddBlog = (e) => {
//         e.preventDefault();
//         const blog = { title, body, author }
//         setIsPending(true);


//         fetch('http://localhost:8000/api/add', {
//             method: 'POST',
//             headers: {
//                 "Content-Type": "application/json",
//                 "Authorization": `Bearer ${token}`
//             },
//             body: JSON.stringify(blog)
//         })
//             .then(() => {
//                 console.log(blog);
//                 console.log("Blog Added Successfully");
//                 navigateRedirect('/');
//             })
//             .catch(error => {
//                 setError(error);
//                 console.log(error.messgae);
//             })
//     }

//     return (

//         <div className="addblog">
//             <h2>Add New Blog</h2>

//             <form onSubmit={handleAddBlog}>
//                 <label>Blog Title: </label>
//                 <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} />

//                 <label>Blog Body: </label>
//                 <textarea required value={body} onChange={(e) => setBody(e.target.value)}></textarea>

//                 <label>Blog Author: </label>
//                 <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} />



//                 <button>Add Blog</button>
//             </form>
//         </div>
//     )
// }

// export default AddBlog;



import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchData } from "./api";

const AddBlog = () => {

    const [title, setTitle] = useState();
    const [body, setBody] = useState();
    const [author, setAuthor] = useState();
    const [blogSubType, setBlogSubType] = useState();
    const [isPending, setIsPending] = useState(false);
    const [error, setError] = useState();
    const navigateRedirect = useNavigate();

    const token = localStorage.getItem('token');
    // console.log(token);


    const handleAddBlog = (e) => {
        e.preventDefault();
        const blog = { title, body, author,blogSubType}
        setIsPending(true);

        // fetch('http://localhost:8000/api/add')  --> Add Blog Without Subscription
        fetchData('/api/addblog-subscripted', {   // Adding Blog With Blog Subscription Type 
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(blog)
        })
            .then(() => {
                console.log(blog);
                console.log("Blog Added Successfully");
                navigateRedirect('/');
            })
            .catch(error => {
                setError(error);
                console.log(error.messgae);
            })
    }

    return (

        <div className="addblog">
            <h2>Add New Blog</h2>

            <form onSubmit={handleAddBlog}>
                <label>Blog Title: </label>
                <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} />

                <label>Blog Body: </label>
                <textarea required value={body} onChange={(e) => setBody(e.target.value)}></textarea>

                <label>Blog Author: </label>
                <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} />

                <label>Blog Subscription Type: </label>
                <select value={blogSubType} onChange={(e) => setBlogSubType(e.target.value)}>
                    <option value="free">Free</option>
                    <option value="bronze">Bronze</option>
                    <option value="silver">Silver</option>
                    <option value="gold">Gold</option>
                </select>

                <button>Add Blog</button>
            </form>
        </div>
    )
}

export default AddBlog;
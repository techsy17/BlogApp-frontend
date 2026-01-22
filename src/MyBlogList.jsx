import { Link } from "react-router-dom";

const MyBlogList = (props) => {

    const myBlogs = props.myBlogs;
    const title = props.title;



    return (
        <div className="my-blog-list">
            <h1>{title}</h1>
            {myBlogs.map((myBlog)=>(
                <div className="all-myblogs" key={myBlog._id}>
                    <Link to={`/myblogs/${myBlog._id}`}>
                    <h2>{myBlog.title}</h2>
                    <p>{myBlog.author}</p>
                    </Link>
                </div>
            ))}
        </div>
    )
}

export default MyBlogList;
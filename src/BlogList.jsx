import { Link } from 'react-router-dom';

const BlogList = (props) => {

    const blogs = props.blogs;
    const title = props.title;

    return (
        <div className="blog-list">

            <h1>{title}</h1>
            {blogs.map((blog) => (
                <div className="all-blogs" key={blog._id}>
                    <Link to={`/blogs/${blog._id}`}>
                        <h2>{blog.title}</h2>
                        <p>{blog.author}</p>
                    </Link>
                </div>
            ))}

        </div>
    );
}

export default BlogList;
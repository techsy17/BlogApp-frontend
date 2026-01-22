import MyBlogList from "./MyBlogList";
import useFetchAuthorized from "./useFetchAuthorized";

const MyBlog = () => {
  const token = localStorage.getItem('token');

  // Use authorized hook with relative endpoint
  const { data, isPending, error } = useFetchAuthorized('/api/myblogs', token);

  // Assuming API returns { UserBlogs: [...] }
  const myBlogs = data?.UserBlogs;

  return (
    <div className="myblogs">
      {error && <div>{error}</div>}
      {isPending && <div>Loading...</div>}
      {myBlogs && <MyBlogList myBlogs={myBlogs} title="My Blogs" />}
    </div>
  );
};

export default MyBlog;

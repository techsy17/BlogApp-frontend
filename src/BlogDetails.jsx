// import { useParams } from "react-router-dom";
// import useFetchAuthorized from "./useFetchAuthorized";
// import { useNavigate } from "react-router-dom";
// import { fetchData } from "./api";

// const BlogDetails = () => {
//   const { id } = useParams();
//   const token = localStorage.getItem('token');
//   const navigateRedirect = useNavigate();

//   // Updated hook using relative endpoint
//   const { data: blog, isPending, error } = useFetchAuthorized(`/api/subscripted-blog/${id}`, token);

//   const handleBackRedirection = () => {
//     navigateRedirect('/');
//   };

//   const handleSubscription = async () => {
//     if (!blog?.userId || !blog?.blogSubType) {
//       return console.log("Blog CreatorId or BlogSubType is not Found");
//     }

//     try {
//       const data = await fetchData('/api/blog-subscription', {
//         method: 'POST',
//         headers: {
//           "Content-Type": "application/json",
//           "Authorization": `Bearer ${token}`
//         },
//         body: JSON.stringify({
//           blogCreatorId: blog.userId,
//           subscriptionType: blog.blogSubType
//         })
//       });

//       if (data.checkoutUrl) {
//         window.location.href = data.checkoutUrl;
//         console.log("Navigate to Payment Page Successfully");
//       } else {
//         console.log("Navigate to Payment Page Unsuccessful");
//       }
//     } catch (err) {
//       console.log(err.message);
//     }
//   };

//   return (
//     <div className="blog-details">
//       {isPending && <div>Loading...</div>}
//       {error && <div>{error}</div>}

//       {blog && (
//         <article>
//           <h2>{blog.title}</h2>
//           <p>Written By {blog.author}</p>
//           {blog.body ? (
//             <div>{blog.body}</div>
//           ) : (
//             <div className="subscribe">
//               Note: Please Subscribe To Read This Blog.
//               <br />
//               <button onClick={handleSubscription}>Subscribe</button>
//             </div>
//           )}

//           <button onClick={handleBackRedirection}>Back</button>
//         </article>
//       )}
//     </div>
//   );
// };

// export default BlogDetails;

import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import useFetch from "./useFetch";
import useFetchAuthorized from "./useFetchAuthorized";
import { fetchData } from "./api";

const BlogDetails = () => {
  const { id } = useParams();
  const token = localStorage.getItem("token");
  const navigateRedirect = useNavigate();

  // 🔥 FIX: visitor vs logged-in endpoint
  const endpoint = token
    ? `/api/subscripted-blog/${id}`
    : `/api/blogs/${id}`;

  const { data: blog, isPending, error } = token
    ? useFetchAuthorized(endpoint, token)
    : useFetch(endpoint);

  const handleBackRedirection = () => {
    navigateRedirect("/");
  };

  const handleSubscription = async () => {
    if (!blog?.userId || !blog?.blogSubType) {
      return console.log("Blog CreatorId or BlogSubType is not Found");
    }

    try {
      const data = await fetchData("/api/blog-subscription", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          blogCreatorId: blog.userId,
          subscriptionType: blog.blogSubType,
        }),
      });

      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      }
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div className="blog-details">
      {isPending && <div>Loading...</div>}
      {error && <div>{error}</div>}

      {blog && (
        <article>
          <h2>{blog.title}</h2>
          <p>Written By {blog.author}</p>

          {blog.body ? (
            <div>{blog.body}</div>
          ) : (
            <div className="subscribe">
              Note: Please Subscribe To Read This Blog.
              <br />
              {token ? (
                <button onClick={handleSubscription}>Subscribe</button>
              ) : (
                <button onClick={() => navigateRedirect("/login")}>
                  Login to Subscribe
                </button>
              )}
            </div>
          )}

          <button onClick={handleBackRedirection}>Back</button>
        </article>
      )}
    </div>
  );
};

export default BlogDetails;


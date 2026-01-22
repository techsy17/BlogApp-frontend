// import { useEffect, useState } from "react";

// const useFetchAuthorized = (url) => {

//     const [data, setData] = useState();
//     const [isPending, setPending] = useState(true);
//     const [error,setError] = useState();

//     const token = localStorage.getItem('token');

//     useEffect(()=>{
//         setTimeout(() => {
//             fetch(url,{
//                 method: 'GET',
//                 headers: {
//                     "Content-Type":"application/json",
//                     "Authorization":`Bearer ${token}`
//                 }
//             }).then(res=>{
//                 return res.json();
//             })
//             .then(data=>{
//                 setData(data);
//                 setPending(false);
//                 console.log(data);
//             })
//             .catch(error=>{
//                 setError(error);
//                 setPending(false);
//                 console.log(error.message);
//             })

//         }, 500);
//     },[url,token])
//     return {data,isPending,error}
// }

// export default useFetchAuthorized;

import { useEffect, useState } from "react";
import { fetchData } from "./api"; // import helper

const useFetchAuthorized = (endpoint) => {
  const [data, setData] = useState();
  const [isPending, setPending] = useState(true);
  const [error, setError] = useState();

  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchAuthorized = async () => {
      setPending(true);
      try {
        const options = token
          ? { headers: { "Authorization": `Bearer ${token}` } }
          : {};

        const result = await fetchData(endpoint, options);
        setData(result);
        setPending(false);
        setError(null);
      } catch (err) {
        setError(err.message);
        setPending(false);
      }
    };

    fetchAuthorized();
  }, [endpoint, token]);

  return { data, isPending, error };
};

export default useFetchAuthorized;

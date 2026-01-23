import { useEffect, useState } from "react";
import { fetchData } from "./api"; 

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

import { useEffect, useState } from "react";
import { fetchData } from "./api"; // helper import

const useFetch = (endpoint) => {
  const [data, setData] = useState(null);
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDataFromAPI = async () => {
      setIsPending(true);
      try {
        const result = await fetchData(endpoint); // relative endpoint
        setData(result);
        setIsPending(false);
        setError(null);
      } catch (err) {
        setError(err.message);
        setIsPending(false);
      }
    };

    fetchDataFromAPI();
  }, [endpoint]);

  return { data, isPending, error };
};

export default useFetch;

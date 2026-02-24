import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Price() {
  const { symbol } = useParams();
  const apiKey = "YOUR_API_KEY";
  const url = `https://rest-sandbox.coinapi.io/v1/exchangerate/${symbol}/USD?apikey=${apiKey}`;

  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(url)
      .then((r) => r.json())
      .then((d) => setData(d));
  }, []);

  if (!data) return <h1>Loading...</h1>;

  return (
    <div>
      <h1>{data.asset_id_base}/{data.asset_id_quote}</h1>
      <h2>{data.rate}</h2>
    </div>
  );
}

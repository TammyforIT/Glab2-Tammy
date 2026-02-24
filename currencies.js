import { Link } from "react-router-dom";

export default function Currencies() {
  const list = [
    { name: "Bitcoin", symbol: "BTC" },
    { name: "Ethereum", symbol: "ETH" },
    { name: "Litecoin", symbol: "LTC" }
  ];

  return (
    <div>
      {list.map((coin) => (
        <Link key={coin.symbol} to={`/price/${coin.symbol}`}>
          <h2>{coin.name}</h2>
        </Link>
      ))}
    </div>
  );
}

import "./styles.css";
import React from "react";

const ratingArr = [
  {
    title: "Dissatisfied (0%)",
    percent: 0,
  },
  {
    title: "It was okay (5%)",
    percent: 0.05,
  },
  {
    title: "It was good (10%)",
    percent: 0.1,
  },
  {
    title: "Absolutely amazing (20%)",
    percent: 0.2,
  },
];
export default function App() {
  const [price, setPrice] = React.useState(0);

  function handlePriceChange(prices) {
    setPrice(prices);
  }

  const [rating1, setRating1] = React.useState(0);
  const [rating2, setRating2] = React.useState(0);

  const average = (rating1 + rating2) / 2;
  const tip = average * price;
  const total = Number(price || 0) + tip;

  function handleResetTill() {
    const confirmed = window.confirm("Are you sure you want to reset till?");
    if (confirmed) setPrice(0);
    setRating1(0);
    setRating2(0);
  }
  return (
    <div className="App">
      <h1>Restaurant Till</h1>
      <Bill price={price} onPrice={handlePriceChange} />
      <SelectPercentage
        value={rating1}
        onRating={setRating1}
        text="How did you like your service?"
      />
      <SelectPercentage
        value={rating2}
        onRating={setRating2}
        text="How did your friend like their serviece?"
      />
      <Final price={price} tip={tip} total={total} />
      <ResetButton onResetTill={handleResetTill} />
    </div>
  );
}

function Bill({ price, onPrice }) {
  return (
    <form>
      <p>How much was your bill?</p>
      <input
        type="number"
        value={price}
        placeholder="Enter your bill here"
        onChange={(e) => onPrice(Number(e.target.value))}
      />
    </form>
  );
}

function SelectPercentage({ text, value, onRating }) {
  return (
    <div>
      <form>
        <p>{text}</p>
        <select
          value={value}
          onChange={(e) => onRating(Number(e.target.value))}
        >
          {ratingArr.map((item, index) => (
            <option key={index} value={item.percent}>
              {item.title}
            </option>
          ))}
        </select>
      </form>
    </div>
  );
}

function Final({ price, total, tip }) {
  {
    /** tip will be the average of the total */
  }
  return (
    <h2 className="final">
      You pay ${total || 0}(${price} + {tip})
    </h2>
  );
}

function ResetButton({ onResetTill }) {
  return <button onClick={onResetTill}>Reset</button>;
}

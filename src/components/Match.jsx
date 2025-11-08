import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { updateMatch } from "../redux/feature/matchSlice";

export default function Match({ match }) {
  const [increment, setIncrement] = useState(0);
  const [decrement, setDecrement] = useState(0);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      updateMatch({
        index: match.index,
        value: increment - decrement,
      })
    );
  }, [increment, decrement]);

  return (
    <div className="match">
      <div className="wrapper">
        <button className="lws-delete">
          <img src="./image/delete.svg" alt="" />
        </button>
        <h3 className="lws-matchName">Match {match.index}</h3>
      </div>
      <div className="inc-dec">
        <form className="incrementForm">
          <h4>Increment</h4>
          <input
            onBlur={(e) => setIncrement(e.target.value)}
            type="number"
            name="increment"
            className="lws-increment"
          />
        </form>
        <form className="decrementForm">
          <h4>Decrement</h4>
          <input
            onBlur={(e) => setDecrement(e.target.value)}
            type="number"
            name="decrement"
            className="lws-decrement"
          />
        </form>
      </div>
      <div className="numbers">
        <h2 className="lws-singleResult">{match.value || 0}</h2>
      </div>
    </div>
  );
}

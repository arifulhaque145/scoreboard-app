import { useDispatch, useSelector } from "react-redux";
import ResetIcon from "../Icons/ResetIcon";
import { addMatch, resetMatches } from "../redux/feature/matchSlice";

export default function AddMatch() {
  const { matches } = useSelector((state) => state.matches);
  const dispatch = useDispatch();

  return (
    <div className="add_match">
      <button
        onClick={() =>
          dispatch(
            addMatch({
              index: matches.length + 1,
              value: 0,
            })
          )
        }
        className="btn lws-addMatch"
      >
        Add Another Match
      </button>
      <button onClick={() => dispatch(resetMatches())} className="lws-reset">
        <ResetIcon />
        <span>Reset</span>
      </button>
    </div>
  );
}

import { useSelector } from "react-redux";
import AddMatch from "./AddMatch";
import Match from "./Match";

export default function MatchContainer() {
  const { matches } = useSelector((state) => state.matches);
  let content;

  if (matches.length === 0) {
    content = (
      <div className="match">
        <div className="wrapper justify-center">
          <h1>No Match Found</h1>
        </div>
      </div>
    );
  } else {
    content = matches.map((match, i) => <Match key={i} match={match} />);
  }

  return (
    <div className="all-matches container">
      {content}
      <AddMatch />
    </div>
  );
}

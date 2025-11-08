import { Provider } from "react-redux";
import "./App.css";
import Header from "./components/Header";
import MatchContainer from "./components/MatchContainer";
import store from "./redux/store";

function App() {
  return (
    <Provider store={store}>
      <section className="section">
        <Header />
        <MatchContainer />
      </section>
    </Provider>
  );
}

export default App;

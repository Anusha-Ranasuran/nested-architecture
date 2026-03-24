import "./App.css";
import NestedComments from "./components/NestedComments";
import commentData from "./data/comments.json";

function App() {
  return (
    <div>
      <h1>Nested Comments</h1>
      <NestedComments
        comments={commentData}
        onSubmit={() => {}}
        onEdit={() => {}}
        onDelete={() => {}}
      />
    </div>
  );
}

export default App;

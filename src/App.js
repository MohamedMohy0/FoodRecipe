import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RecipeFinder from "./RecipeFinder";
import RecipeDetail from "./RecipeDetail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RecipeFinder />} />
        <Route path="/recipe/:id" element={<RecipeDetail />} />
      </Routes>
    </Router>
  );
}

export default App;

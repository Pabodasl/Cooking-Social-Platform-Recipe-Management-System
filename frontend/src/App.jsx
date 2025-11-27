// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RecipeList from "./Pages/RecipeList";
import RecipeDetails from "./Pages/RecipeDetails"; // Import the RecipeDetails page
import AddRecipe from "./Pages/AddRecipe";
import RecipeTable from './Pages/RecipeTable'; 
import UpdateRecipe from "./Pages/UpdateRecipe";
import RecipeManagementLanding from "./Pages/RecipeManagementLanding";



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RecipeList />} />
        <Route path="/recipe/:id" element={<RecipeDetails />} /> {/* Add the route */}
        <Route path="/add-recipe" element={<AddRecipe />} />
        <Route path="/recipe-table" element={<RecipeTable />} />
        <Route path="/update-recipe/:id" element={<UpdateRecipe />} />
        <Route path="/landing-page" element={<RecipeManagementLanding />} />
      

      
      </Routes>
    </Router>
  );
}

export default App;

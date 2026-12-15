import { BrowserRouter, Routes, Route } from "react-router-dom";
import { getBoards } from "./api/boardApi";
import { useEffect } from "react";
import BoardsPage from "./pages/BoardsPage";
import BoardPage from "./pages/BoardPage";

const App = () => {
  useEffect(() => {
    const fetchBoards = async () => {
      const result = await getBoards();

      console.log(result);
    };

    fetchBoards();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BoardsPage />} />

        <Route path="/boards" element={<BoardsPage />} />

        <Route path="/boards/:boardId" element={<BoardPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

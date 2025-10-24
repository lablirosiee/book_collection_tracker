import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Navigation from "./components/Navigation";
import Category from "./pages/Category";
import Book from "./pages/Book";
import Title from "./pages/Title";
import Author from "./pages/Author";
import About from "./pages/About";
import Home from "./pages/Home";
import BookList from "./pages/BookList";
import { BrowserRouter, Routes, Route } from "react-router";
function App() {
  return (
    <>
      <div className="App-content">
        <BrowserRouter>
          <Navigation />
          <Routes>
            <Route path="/category" element={<Category />} />
            <Route path="/book" element={<Book />} />
            <Route path="/title" element={<Title />} />
            <Route path="/author" element={<Author />} />
            <Route path="/about" element={<About />} />
            <Route path="/" element={<Home />} />
            <Route path="/booklist" element={<BookList />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;

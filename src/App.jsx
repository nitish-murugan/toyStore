import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';
import CategoryPage from './pages/CategoryPage';
import HolidayGifts from './pages/HolidayGifts';
import AllCollections from './pages/AllCollections';
import TypeOfToys from './pages/TypeOfToys';
import ShopByAge from './pages/ShopByAge';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/category/:id" element={<CategoryPage />} />
            <Route path="/holiday-gifts" element={<HolidayGifts />} />
            <Route path="/all-collections" element={<AllCollections />} />
            <Route path="/type-of-toys" element={<TypeOfToys />} />
            <Route path="/shop-by-age" element={<ShopByAge />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

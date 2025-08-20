import { Route, Routes } from "react-router-dom";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import Header from "./components/Header";
import {Toaster} from 'react-hot-toast'

function App() {
  return (
    <div className="container mx-auto">
      <Header/>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/add-products" element={<ProductForm />} />
        <Route path="/edit-product/:id" element={<ProductForm />} />
      </Routes>
      <Toaster/>
    </div>
  );
}

export default App;

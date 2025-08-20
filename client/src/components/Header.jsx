import { Link } from 'react-router-dom'

function Header() {
  return (
<nav className=" py-4 mb-2">
  <div className=" container mx-auto flex justify-between items-center">
    <Link to={'/'} className=" font-bold text-3xl m-4 text-sky-700">Product Manager</Link>
    <div>
      <Link to={'/add-products'} className=" px-4 py-2 rounded-lg font-bold bg-sky-700 text-white">Add Product</Link>
      
    </div>
  </div>
    

</nav>
  )
}

export default Header

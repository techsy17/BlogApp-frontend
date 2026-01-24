// import './App.css'
import './index.css'
import Navbar from './Navbar'
import Home from './Home'
import BlogDetails from './BlogDetails'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import AddBlog from './AddBlog'
import UpdateBlog from './UpdateBlog'
import Login from './Login'
import { useLocation } from 'react-router-dom'
import Register from './Register'
import MyBlogList from './MyBlogList'
import MyBlog from './MyBlog'
import MyBlogDetails from './MyBlogDetails'
import UpdateMyBlog from './UpdateMyBlog'
import NotFound from './NotFound'
// import 'react-toastify/dist/ReactToastify.css';
// import { ToastContainer } from 'react-toastify'

function App() {

 const location = useLocation();
  // const excludeNavbar = location.path === '/login'

  return (
    // <Router>
      <div className="App">
        {/* <Navbar /> */}
        {location.pathname !== "/login" && location.pathname !== "/register" && <Navbar />}


        <div className="content">
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route exact path="/home" element={<Home />} />
            <Route path="/blogs/:id" element={<BlogDetails />} />
            <Route path="/addblog" element={<AddBlog/>}/>
            <Route path="/updateblog/:id" element={<UpdateBlog/>}/>
            <Route path='/login' element={<Login />}/>
            <Route path='/register' element={<Register />}/>
            <Route path='/myblogs' element={<MyBlog/>}/>
            <Route path='/myblogs/:id' element={<MyBlogDetails/>}/>
            <Route path='/updatemyblog/:id' element={<UpdateMyBlog/>}/>
            <Route path='*' element={<NotFound/>}/>
          </Routes>
           {/* <ToastContainer position="top-right" autoClose={3000} /> */}
        </div>
      </div>
    // </Router>
  )
}

export default App

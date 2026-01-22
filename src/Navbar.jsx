import { useNavigate } from "react-router-dom";

const Navbar = () => {

    const navigate = useNavigate();
    
    const user = localStorage.getItem('loggedInUserName')
    console.log(user);
    
    const logoutUser = ()=>{
        localStorage.removeItem('token');
        localStorage.removeItem('loggedInUserName');
        navigate('/login');
    }

    return ( 
        <nav className="navbar">
            <h1>My Blog's</h1>
            <div className="links">
                <a href="/">Home</a>
                {(user) && <a href="/addblog">New Blog</a>}
                {(user) && <a href="/myblogs">Blog List</a>}
                {(!user) && <a href="/login">Login</a>}

                {(user) && <span className="username"> Welcome, {user}</span>}
                {(user) && <a href="/login" onClick={logoutUser}>Logout</a>}


            </div>
        </nav>
     );
}
 
export default Navbar;
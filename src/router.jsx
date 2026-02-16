import { createBrowserRouter } from "react-router-dom"
import Home from './components/home/Home';
import Contact from './components/contact/Contact';
import Login from './components/login/Login';
import Register from './components/register/Register';
import MainLayout from './layout/MainLayout';


const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [

            {
                path: "/",
                element: <Home />
            },
            {
                path: 'contact',
                element: <Contact />
            },
            {
                path: 'login',
                element: <Login />
            },
            {
                path: 'register',
                element: <Register />
            }
        ]
    }
]);
export default router;
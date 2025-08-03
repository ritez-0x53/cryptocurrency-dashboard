import './App.css'
import Navbar from './components/Navbar'
import { createBrowserRouter,RouterProvider } from 'react-router'
import RootLayout from './layout/RootLayout'
import Home from './pages/Home'

const routes = createBrowserRouter([
  {
    path:"/",
    element: <RootLayout/>,
    children : [
      {
        index : true,
        Component : Home
      }
    ]
  }
])

function App() {

  return (
    <>
    <RouterProvider router={routes} />
    </>
  )
}

export default App

import React, { useState } from "react";
import "./App.css";
// import About from "./components/About";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import Alert from "./components/Alert";
import Footer from "./components/Footer";

// Import everything we need from react-router-dom
// import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";


function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    });
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  }

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#002441';
      showAlert("Dark mode has been enabled!", "success");
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled!", "success");
    }
  }

  // 1. Create a Layout component to wrap your Navbar and Alert around your pages
 
    return (
      <>
        <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} />

        <Alert alert={alert} />

        <div className="container my-3">
          <TextForm showAlert={showAlert} heading="Enter the Text to Analyze Below" mode={mode} />
          {/* <Outlet /> */}
        </div>

        <Footer mode={mode} />
      </>
    );
 

  // 2. Set up the router using the Layout
  // const router = createBrowserRouter([
  //   {
  //     children: [
  //       {
  //         path: "/", // When at exactly "/logo", show TextForm
  //         element: <Layout/>
  //       },
  //       {
  //         path: "/home", // When at  "/home", show home page
  //         element: <Layout />
  //       },
  //       {
  //         path: "/about", // When at "/about", show About
  //         element: <About mode={mode} />
  //       }
  //     ]
  //   }
  // ]);

  // 3. We only need ONE return statement, and it just returns the Router!
  // return <RouterProvider router={router} />;
}

export default App;
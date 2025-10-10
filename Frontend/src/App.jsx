// import { useState } from 'react'
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import SideBar from "./Pages/SideBar";
// import Dashboard from "./Pages/Dashboard";
// import Leave from "./Pages/Leave";
// import Employee from "./Pages/Employee";
// import PayRoll from "./Pages/PayRoll";
// import Announcement from "./Pages/Announcement";
// import CompanyPolicy from "./Pages/CompanyPolicy";
// import ProfileSettings from "./Pages/ProfileSettings";
// import { Box } from "@mui/material";
import Login from './Pages/Login'
import React from 'react'
import './App.css'
// import Dashboard from './Pages/Dashboard'
function App() {
  return (
    /*right now after the login it will go to dashboard
    i will implement the login functionality later
    for now i am just focusing on the sidebar and the pages*/
    // <BrowserRouter>
    //   <Routes>
    //     {/* <Route path="/" element={<Login />} /> */}
    //     {/* <Route path="/dashboard" element={ */}
    //      <Route path="/" element={  
    //       <Box sx={{ display: "flex" }}>
    //         <SideBar />
    //         <Box sx={{ flexGrow: 1, p: 3 }}>
    //           <Dashboard />
    //         </Box>
    //       </Box>
    //     } />
    //     <Route path="/leave" element={
    //       <Box sx={{ display: "flex" }}>
    //         <SideBar />
    //         <Box sx={{ flexGrow: 1, p: 3 }}>
    //           <Leave />
    //         </Box>
    //       </Box>
    //     } />
    //     <Route path="/employee" element={
    //       <Box sx={{ display: "flex" }}>
    //         <SideBar />
    //         <Box sx={{ flexGrow: 1, p: 3 }}>
    //           <Employee />
    //         </Box>
    //       </Box>
    //     } />
    //     <Route path="/payroll" element={
    //       <Box sx={{ display: "flex" }}>
    //         <SideBar />
    //         <Box sx={{ flexGrow: 1, p: 3 }}>
    //           <PayRoll />
    //         </Box>
    //       </Box>
    //     } />
    //     <Route path="/announcement" element={
    //       <Box sx={{ display: "flex" }}>
    //         <SideBar />
    //         <Box sx={{ flexGrow: 1, p: 3 }}>
    //           <Announcement />
    //         </Box>
    //       </Box>
    //     } />
    //     <Route path="/companypolicy" element={
    //       <Box sx={{ display: "flex" }}>
    //         <SideBar />
    //         <Box sx={{ flexGrow: 1, p: 3 }}>
    //           <CompanyPolicy />
    //         </Box>
    //       </Box>
    //     } />
    //     <Route path="/profile&settings" element={
    //       <Box sx={{ display: "flex" }}>
    //         <SideBar />
    //         <Box sx={{ flexGrow: 1, p: 3 }}>
    //           <ProfileSettings />
    //         </Box>
    //       </Box>
    //     } />
    //   </Routes>
    // </BrowserRouter>
    <>
   <Login /> 

    </>
  )
}

export default App

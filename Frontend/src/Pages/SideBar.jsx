import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PaidIcon from "@mui/icons-material/Paid";
import CampaignIcon from "@mui/icons-material/Campaign";
import PolicyIcon from "@mui/icons-material/Policy";
import SettingsIcon from "@mui/icons-material/Settings";
// import LogoutIcon from "@mui/icons-material/Logout";

function SideBar() {
  const location = useLocation();

  const menu = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" }, //i think this is default path
    { text: "Leaves", icon: <CalendarMonthIcon />, path: "/leave" },
    { text: "Employees", icon: <PeopleIcon />, path: "/employee" },
    { text: "Payroll", icon: <PaidIcon />, path: "/payroll" },
    { text: "Announcements", icon: <CampaignIcon />, path: "/announcement" },
    { text: "Company Policy", icon: <PolicyIcon />, path: "/companypolicy" },
    {
      text: "Profile & Settings",
      icon: <SettingsIcon />,
      path: "/profile&settings",
    },
  ];

  return (
    <Drawer
      variant="permanent" //remain visible later on i will change it
      sx={{
        width: 270, 
        "& .MuiDrawer-paper": {
          width: 270,
          background: "linear-gradient(135deg, #0E182D 0%, #0A1F5C 100%)", 
          color: "white",
          paddingTop: "35px",
          paddingLeft: "25px",
          paddingRight: "25px",
        },
      }}
    >
      <img
        src="/logo.png"
        alt="HeytelX"
        width={130}
        style={{ display: "block", margin: "0 auto 35px auto" }}
      />
      

      <List>
        {menu.map((item, index) => (
          <ListItem key={index} disablePadding>
            <ListItemButton
              component={Link}
              to={item.path}
              sx={{
                backgroundColor: location.pathname === item.path ? '#01B9FF' : 'transparent',
                borderRadius: '8px', 
                
                color: location.pathname === item.path ? 'white' : 'inherit',
                '&:hover': {
                  backgroundColor: location.pathname === item.path ? '#01B9FF' : 'transparent !important',
                },
              }}
            >
              {" "}
              {/*link to the path*/}
              <ListItemIcon sx={{ color: "white" }}>
                {item.icon}
              </ListItemIcon>{" "}
              {/* show the color of the icon */}
              <ListItemText primary={item.text} />{" "}
              {/* show the text color of the icon */}
            </ListItemButton>
          </ListItem>
        ))}

        {/* Logout Button */}
        {/* <ListItem disablePadding>
          <ListItemButton component={Link} to="/login">
            <ListItemIcon sx={{ color: "white" }}>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem> */}
      </List>
    </Drawer>
  );
}

export default SideBar;

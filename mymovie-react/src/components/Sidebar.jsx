import { Box, List, ListItemButton, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Sidebar() {
  const { isAdmin } = useContext(AuthContext);

  return (
    <Box sx={{ width: 200, bgcolor: "#f5f5f5", minHeight: "100vh", p: 2 }}>
      <List>
        <ListItemButton component={Link} to="/movies">
          <ListItemText primary="Movies" />
        </ListItemButton>
        {isAdmin() && (
          <>
            <ListItemButton component={Link} to="/admin">
              <ListItemText primary="Users" />
            </ListItemButton>
            <ListItemButton component={Link} to="/add-movie">
              <ListItemText primary="Add Movie" />
            </ListItemButton>
          </>
        )}
      </List>
    </Box>
  );
}

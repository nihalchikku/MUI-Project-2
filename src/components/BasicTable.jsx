
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Select,
  MenuItem,
  AppBar,
  Toolbar,
  Typography,
  Box
} from "@mui/material";
import Pagination from "@mui/material/Pagination";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import MenuIcon from "@mui/icons-material/Menu";
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { useState } from "react";

export default function BasicTable() {
  const [rows,setRows]= useState([
    { name: "Rahul", status: "Active" },
    { name: "Anu", status: "Pending" },
    { name: "John", status: "Inactive" },
    {name: "Amal", status: "Active"},
    {name: "Hisham", status: "Inactive"},
    {name: "Nihal", status: "Pending"}
  ]);

  const [order,setOrder] = useState("asc");

  const [search, setSearch] = useState("");

  const [page,setPage] = useState(1);

  const [open, setOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  
  const rowsPerPage = 5;

  const sortedRows = [...rows].sort((a,b)=>{
    if(order === "asc"){
        return a.name.localeCompare(b.name);
    }else {
        return b.name.localeCompare(a.name);
    }
  });

  const filteredRows = sortedRows.filter((row)=>
    row.name.toLowerCase().includes(search.toLowerCase())
);

const paginatedRows = filteredRows.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
);

const handleDelete = (name) => {
    setRows(rows.filter((row)=>
    row.name !== name));
    setPage(1);
};

const handleEditClick = (row) => {
    setEditRow(row);
    setOpen(true);
};

const handleSave = () => {
    setRows(rows.map((row)=>
    row.name === editRow.name ? editRow : row));
    setOpen(false);
}

  return (
    <>
        <AppBar position="static">
            <Toolbar sx={{display:"flex",justifyContent:"space-between"}}>
                <Box sx={{display:"flex",alignItems:"center",gap:2}}>
                    <Typography variant="h6">My Users Table</Typography>
                    <Button color="inherit">Home</Button>
                    <Button color="inherit">About</Button>
                </Box>
                <Box sx={{display:"flex",alignItems:"center",gap:1}}>
                    <TextField
                    size="small"
                    placeholder="Search name"
                    value={search}
                    onChange={(e)=> {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                    sx={{backgroundColor:"white",borderRadius:1}}
                    />
                    <IconButton color="inherit">
                        <MenuIcon />
                    </IconButton>
                    <IconButton color="inherit">
                        <PersonAddIcon />
                    </IconButton>
                </Box>
            </Toolbar>
        </AppBar>
      <TableContainer
        component={Paper} sx={{padding:2}}>
            
        <Table>
          <TableHead>
            <TableRow>
              <TableCell onClick={()=> setOrder(order === "asc" ? "desc" : "asc")}
               sx={{cursor:"pointer",fontWeight:"bold"}}>Name</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>

            {paginatedRows.map((row, index) => (
              <TableRow key={index}>
                <TableCell>{row.name}</TableCell>
                <TableCell>
                  <Chip
                    label={row.status}
                    color={
                      row.status === "Active"
                        ? "success"
                        : row.status === "Pending"
                        ? "warning"
                        : "error"
                    }
                  />
                </TableCell>
                <TableCell>
                  <IconButton onClick={()=>
                    handleEditClick(row)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={()=>
                    handleDelete(row.name)}
                  >
                    <DeleteIcon color="error" />
                    
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
            <Pagination 
            count={Math.ceil(filteredRows.length / rowsPerPage)}
            page={page}
            onChange={(e, value)=>
                setPage(value)}
                sx={{marginTop:2,display:"flex",justifyContent:"center"}}
            />
            <Dialog open={open} onClose={() => setOpen(false)}>
                    <DialogTitle>Edit User</DialogTitle>
                    <DialogContent sx={{display:"flex",flexDirection:"column",gap:2}}>
                        <TextField
                        label="Name"
                        value={editRow?.name|| ""
                    }
                    onChange={(e)=>
                        setEditRow({...editRow,name:e.target.value})
                    }
                    />
                    <Select 
                        value={editRow?.status || "" }
                        onChange={(e)=>
                            setEditRow({...editRow ,
                                status:e.target.value })
                        }
                        >

                            <MenuItem
                            value="Active">Active</MenuItem>
                            <MenuItem
                            value="Pending">Pending</MenuItem>
                            <MenuItem
                            value="Inactive">Inactive</MenuItem>
                        </Select>
                    </DialogContent>

                    <DialogActions>
                        <Button onClick={()=>
                            setOpen(false)}>Cancel</Button>
                        <Button variant="contained" onClick={handleSave}>Save</Button>
                    </DialogActions>
                </Dialog>

      </TableContainer>
      </>
  );
}
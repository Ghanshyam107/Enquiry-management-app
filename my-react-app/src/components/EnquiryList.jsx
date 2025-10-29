import React, { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  TextField,
  Box,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "axios";
import { motion } from "framer-motion";

const API = "http://127.0.0.1:8000/api/enquiries/";

export default function EnquiryList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState("");

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API);
      setItems(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    const listener = () => fetchAll();
    window.addEventListener("enquiry:created", listener);
    return () => window.removeEventListener("enquiry:created", listener);
  }, []);

  // ✅ Updated delete handler (admin-only delete check)
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this enquiry?")) return;

    try {
      const res = await axios.delete(`${API}${id}/`);
      if (res.status === 204) {
        alert("✅ Enquiry deleted successfully!");
        fetchAll();
      } else {
        alert("⚠️ Unexpected response while deleting.");
      }
    } catch (err) {
      if (err.response && err.response.status === 403) {
        alert("❌ You don’t have permission to delete this enquiry (Admin only).");
      } else if (err.response && err.response.status === 401) {
        alert("🔒 Please log in as an admin to perform this action.");
      } else {
        alert("🚨 Delete failed due to a server or network error.");
      }
      console.error("Delete error:", err);
    }
  };

  const filtered = items.filter((it) => {
    if (!q.trim()) return true;
    const t = q.toLowerCase();
    return it.name.toLowerCase().includes(t) || it.email.toLowerCase().includes(t);
  });

  return (
    <motion.div
      initial={{ x: 10, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Paper className="card" sx={{ p: 2 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 1,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            All Enquiries
          </Typography>
          <TextField
            size="small"
            placeholder="Search name or email"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </Box>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Message</TableCell>
              <TableCell>Date</TableCell>
              <TableCell align="center">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6}>Loading...</TableCell>
              </TableRow>
            ) : filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6}>No enquiries found.</TableCell>
              </TableRow>
            ) : (
              filtered.map((it) => (
                <TableRow key={it.id} hover>
                  <TableCell>{it.name}</TableCell>
                  <TableCell>{it.email}</TableCell>
                  <TableCell>{it.phone}</TableCell>
                  <TableCell style={{ maxWidth: 260, whiteSpace: "pre-wrap" }}>
                    {it.message}
                  </TableCell>
                  <TableCell>
                    {new Date(it.created_at).toLocaleString()}
                  </TableCell>
                  <TableCell align="center">
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleDelete(it.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Paper>
    </motion.div>
  );
}

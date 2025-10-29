// src/App.jsx
import React from "react";
import { Container, Box, Typography } from "@mui/material";
import EnquiryForm from "./components/EnquiryForm";
import EnquiryList from "./components/EnquiryList";
import { motion } from "framer-motion";
import "./index.css";
import './App.css';


export default function App(){
  return (
    <Container className="app-container">
      <motion.div initial={{ y:-20, opacity:0 }} animate={{ y:0, opacity:1 }} transition={{ duration:0.6 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight:700, color:"#0f172a" }}>
          💬 Customer Enquiry Management
        </Typography>
        <Typography sx={{ color:"var(--muted)", mb:3 }}>
         
        </Typography>
      </motion.div>

      <Box sx={{ display:"grid", gridTemplateColumns:{ xs:"1fr", md:"420px 1fr" }, gap:2 }}>
        <EnquiryForm />
        <EnquiryList />
      </Box>
    </Container>
  );
}

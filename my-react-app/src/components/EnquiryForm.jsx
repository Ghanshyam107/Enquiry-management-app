// src/components/EnquiryForm.jsx
import React, { useState } from "react";
import { Paper, Box, TextField, Button, Typography } from "@mui/material";
import axios from "axios";
import { motion } from "framer-motion";

const API = "http://127.0.0.1:8000/api/enquiries/";

export default function EnquiryForm(){
  const [form, setForm] = useState({ name:"", email:"", phone:"", message:"" });
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState(null);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setNotice(null);

    if(!form.name.trim() || !form.email.trim() || !form.message.trim()){
      setNotice({ type:"error", text:"Please fill Name, Email and Message." });
      return;
    }

    try{
      setLoading(true);
      const resp = await axios.post(API, form);
      setForm({ name:"", email:"", phone:"", message:"" });
      setNotice({ type:"success", text:"Enquiry submitted successfully." });
      // notify list to refresh
      window.dispatchEvent(new CustomEvent("enquiry:created"));
      console.log("Success response:", resp.data);
    }catch(err){
      // show server error message when available
      console.error("Submit error:", err);
      if(err.response && err.response.data){
        // Detailed message from server
        setNotice({ type:"error", text: JSON.stringify(err.response.data) });
      } else {
        setNotice({ type:"error", text:"Network error — check backend server." });
      }
    }finally{
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ x:-10, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration:0.5 }}>
      <Paper className="card" sx={{ p:2 }}>
        <Typography variant="h6" sx={{ fontWeight:700, mb:1 }}>Submit Enquiry</Typography>
        {notice && <Box sx={{ mb:2, color: notice.type==="success" ? "green" : "crimson" }}>{notice.text}</Box>}

        <Box component="form" onSubmit={submit} sx={{ display:"grid", gap:2 }}>
          <TextField label="Full name" name="name" value={form.name} onChange={handleChange} required />
          <TextField label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
          <TextField label="Phone (optional)" name="phone" value={form.phone} onChange={handleChange} />
          <TextField label="Message" name="message" multiline rows={4} value={form.message} onChange={handleChange} required />
          <Box sx={{ display:"flex", gap:1 }}>
            <Button type="submit" variant="contained" disabled={loading} sx={{ backgroundColor:"var(--accent)" }}>
              {loading ? "Submitting..." : "Submit"}
            </Button>
            <Button type="button" variant="outlined" onClick={() => setForm({ name:"", email:"", phone:"", message:"" })}>
              Clear
            </Button>
          </Box>
        </Box>
      </Paper>
    </motion.div>
  );
}

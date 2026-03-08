import '@/config/env.js';
import express from "express";
import upload from "@/routes/upload.js";
import query from '@/routes/query.js'


const app = express();

app.use(express.json());

app.use("/upload", upload);
app.use("/query", query);

app.listen(3000, () => {
    console.log("RAG server running");
});
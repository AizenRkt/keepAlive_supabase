import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;

const SUPABASE_URL = "https://jigpxtgfatwpbhxusijm.supabase.co";
const SUPABASE_KEY = "sb_publishable_Wc91MGJ8QK-AWUPHkw8mkg_GayrN8xl";

app.get("/", async (req, res) => {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/storage/v1/bucket`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        }
      }
    );

    const data = await response.json();
    console.log("Ping Storage OK");

    res.send("Supabase Storage ping OK");
  } catch (err) {
    console.error(err);
    res.status(500).send("Erreur ping");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

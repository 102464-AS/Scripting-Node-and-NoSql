const express = require('express')
const { client } = require("./src/dbConnect.js")

const port = 8080;
const app = express()

app.get('/', (req, res) => {
    async function run() {
      try {
        await client.connect();
       await client.db("admin").command({ ping: 1 });
        res.send("Connected to MongoDB successfully!")
      } finally {
      await client.close();
      }
    }

    run().catch(console.dir);
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
}); 


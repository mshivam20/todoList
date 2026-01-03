import express from "express";
import bodyParser from "body-parser";
import pg from "pg";


const app = express();
const port = 3000;

const db=new pg.Client({
  user:"postgres",
  host:"localhost",
  database:"postgres",
  password:"isbm@123",
  port:5432
});

db.connect();





app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let result = await db.query('SELECT*FROM todo');
let items = result.rows;


app.get("/",async (req, res) => {
  let result = await db.query('SELECT*FROM todo');
let items = result.rows;
  res.render("index.ejs", {
    listTitle: "Today",
    listItems: items,
  });
});

app.post("/add", (req, res) => {
  const item = req.body.newItem;
  db.query('INSERT INTO todo(title) VALUES ($1)',[item]);
  res.redirect("/");
});

app.post("/edit", (req, res) => {
  const itemId=req.body.updatedItemId;
  const newTitle=req.body.updatedItemTitle;
  db.query('UPDATE todo SET title=$1 WHERE id=$2',[newTitle,itemId]);
  res.redirect("/");  
});

app.post("/delete", (req, res) => {
  const itemId=req.body.deleteItemId;
  db.query('DELETE FROM todo WHERE id=$1',[itemId]);
  res.redirect("/");  
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

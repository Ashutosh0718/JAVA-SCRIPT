import express from "express";
import fs from "fs";

const app = express();
app.use(express.json());

// Load books.json once at startup
const bookData = JSON.parse(fs.readFileSync("./books.json", { encoding: "utf-8" }));

// GET all books
app.get("/api/v1/books", (req, res) => {
  try {
    res.status(200).json({
      status: "success",
      data: { books: bookData }
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: "Internal Server Error",
      reason: error.message
    });
  }
});

// GET book by ID
app.get("/api/v1/books/:id", (req, res) => {
  try {
    const book = bookData.find(b => b.id === Number(req.params.id));
    if (!book) {
      return res.status(404).json({
        status: "fail",
        message: "No Book found for ID " + req.params.id
      });
    }
    res.status(200).json({
      status: "success",
      data: { book }
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: "Internal Server Error",
      reason: error.message
    });
  }
});

// POST new book
app.post("/api/v1/books", (req, res) => {
  try {
    bookData.push(req.body);

    // Write back to SAME file you read from
    fs.writeFileSync("./books.json", JSON.stringify(bookData, null, 2));

    res.status(201).json({
      status: "success",
      data: { book: req.body }
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: "Internal Server Error",
      reason: error.message
    });
  }
});

// Start server
app.listen(8000, () => {
  console.log("Server is running on port 8000...");
});

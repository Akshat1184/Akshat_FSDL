const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("API is running 🚀");
});

let books = []; // in-memory database

// GET all books
app.get("/books", (req, res) => {
    res.json(books);
});

// GET book by ISBN
app.get("/books/:isbn", (req, res) => {
    const book = books.find(b => b.isbn === req.params.isbn);
    if (book) res.json(book);
    else res.status(404).send("Book not found");
});

// POST add new book
app.post("/books", (req, res) => {
    const { name, isbn, author, publisher } = req.body;

    if (!name || !isbn) {
        return res.status(400).send("Name and ISBN required");
    }

    const newBook = { name, isbn, author, publisher };
    books.push(newBook);

    res.status(201).json(newBook);
});

// PUT update book
app.put("/books/:isbn", (req, res) => {
    const book = books.find(b => b.isbn === req.params.isbn);

    if (!book) return res.status(404).send("Book not found");

    book.name = req.body.name || book.name;
    book.author = req.body.author || book.author;
    book.publisher = req.body.publisher || book.publisher;

    res.json(book);
});

// DELETE book
app.delete("/books/:isbn", (req, res) => {
    books = books.filter(b => b.isbn !== req.params.isbn);
    res.send("Book deleted");
});

app.listen(3001, () => {
    console.log("Server running on http://localhost:3001");
});
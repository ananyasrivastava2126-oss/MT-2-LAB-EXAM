
import express from "express";

const app = express();
const PORT = 4000;

// Middleware
app.use(express.json());

// Initial books
let books = [
    {
        id: 1,
        title: "Node.js Basics",
        author: "A. Sharma",
        category: "Programming",
        price: 450,
        availableCopies: 3
    },
    {
        id: 2,
        title: "Express in Action",
        author: "R. Khan",
        category: "Programming",
        price: 600,
        availableCopies: 0
    },
    {
        id: 3,
        title: "Database Design",
        author: "S. Iyer",
        category: "Database",
        price: 550,
        availableCopies: 5
    }
];

// Q1: HTML responses

app.get("/", (req, res) => {
    res.status(200).send("<h1>Welcome to College Library</h1>");
});

app.get("/about", (req, res) => {
    res.status(200).send(`
        <h1>College Library</h1>
        <p>Opening Hours: 9 AM to 5 PM</p>
    `);
});

// Q2: JSON responses

app.get("/books", (req, res) => {
    res.status(200).json(books);
});

app.get("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json(book);
});

// Q3: Add a book

app.post("/books", (req, res) => {
    const { id, title, author, category, price, availableCopies } = req.body;

    if (
        id === undefined || title === undefined ||
        author === undefined || category === undefined ||
        price === undefined || availableCopies === undefined ||
        !Number.isFinite(Number(price)) || Number(price) <= 0
    ) {
        return res.status(400).json({
            message: "Missing fields or invalid price"
        });
    }

    if (books.some(b => b.id === Number(id))) {
        return res.status(409).json({
            message: "Book ID already exists"
        });
    }

    const newBook = {
        id: Number(id),
        title,
        author,
        category,
        price: Number(price),
        availableCopies
    };

    books.push(newBook);

    res.status(201).json({
        message: "Book added successfully",
        book: newBook
    });
});

// Update a book

app.put("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Book not found" });
    }

    books[index] = {
        ...books[index],
        ...req.body,
        id: books[index].id
    };

    res.status(200).json({
        message: "Book updated successfully",
        book: books[index]
    });
});

// Delete a book

app.delete("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Book not found" });
    }

    const deletedBook = books.splice(index, 1);

    res.status(200).json({
        message: "Book deleted successfully",
        book: deletedBook[0]
    });
});

// Q4: Unknown route

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// Error handling middleware

app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON"
        });
    }

    res.status(500).json({
        message: "Internal Server Error"
    });
});

// Start server

app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:${PORT}`);
});

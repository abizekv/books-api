const express = require('express')
const app = express()

app.use(express.json())

//example books
const bookShelf = [
  { id: 1, title: "To Kill a Mockingbird", author: "Harper Lee" },
  { id: 2, title: "1984", author: "George Orwell" },
  { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
  { id: 4, title: "The Catcher in the Rye", author: "J.D. Salinger" },
  { id: 5, title: "Pride and Prejudice", author: "Jane Austen" },
];

//show all books
app.get('/books', (req, res) => {
    res.json(bookShelf)
})

//add new book
app.post('/books', (req, res) => {
    const { id, title, author } = req.body
    if (!id || !title || !author) {
        return res.status(400).json('id, title and author are required')
    }
    bookShelf.push({ id, title, author })
    res.json(['new book added successfully', bookShelf])
})

//edit a particular book
app.put('/books/:id', (req, res) => {
    const { title, author } = req.body

    const bookToEdit = bookShelf.find(book => book.id === parseInt(req.params.id))
    console.log(bookToEdit)
    if (!bookToEdit) {
        return res.status(400).json('book not found')
    }
    if (!title || !author) {
        return res.json('title and author should not be empty')
    }
    bookToEdit.title = title
    bookToEdit.author = author
    res.json(['book successfully edited', bookShelf])
})
//delete a book
app.delete('/books/:id', (req, res) => {
    const bookIndex = bookShelf.findIndex(book => book.id === parseInt(req.params.id))
    bookShelf.splice(bookIndex, 1)
    res.json(['deleted book successfully', bookShelf])
})


app.listen(3000, () => {
    console.log('listening on port 3000')
})
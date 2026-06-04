const fs = require('fs');
const booksPath = `${__dirname}/../dev-data/data/books.json`;
const books = JSON.parse(fs.readFileSync(booksPath));

exports.checkID = (req, res, next) => {
  const id = req.params.id * 1;
  const book = books.find(book => book.id === id);
  if(!book) {
    return res.status(404).json({
      status: 'fail',
      message: 'Invalid ID'
    });
  }
  req.book = book;
  next();
}

exports.checkBody = (req, res, next) => {
  if(!req.body.title) {
    return res.status(400).json({
      status: 'fail',
      message: 'Missing title'
    });
  }
  next();
}

exports.getAllBooks = (req, res) => {
  console.log(req.requestTime);
  res.status(200).json({
    status: "success",
    requestedAt: req.requestTime,
    results: books.length,
    data: {
      books
    },
  });
}

exports.getBook = (req, res) => {
  res.status(200).json({
    status: "success",
    data: {
      book: req.book
    }
  });
}

exports.createBook = (req, res) => {
  const newId = books[books.length - 1].id + 1;
  const newBook = {id:newId, ...req.body};

  books.push(newBook);
  
  fs.writeFile(booksPath,
    JSON.stringify(books),
    err => {
      if (err) {
        return res.status(500).json({
          status: "error",
          message: "Could not save book"
        });
      }

      res.status(201).json({
        status: "success",
        data: {
          book: newBook
        },
      });
    },
  );
}

exports.updateBook =  (req, res) => {

  res.status(200).json({
    status: "success",
    data: {
      book: '<Updated thru here...>'
    }
  })
}

exports.deleteBook = (req, res) => {
  res.status(204).json({
    status: 'success',
    data: null
  })

}

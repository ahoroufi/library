const express = require("express");
const app = express();
const fs = require('fs');

app.use(express.json());

const documents = JSON.parse(fs.readFileSync('./dev-data/data/docs.json'));

app.get('/api/v1/docs', (req, res) => {
  res.status(200).json({
    status: "success",
    results: documents.length,
    data: {
      documents
    },
  });
});

app.get('/api/v1/doc/:id', (req, res) => {
  const id = req.params.id * 1;
  const document = documents.find(doc => doc.id === id);
  if (!document) {
    return res.status(404).json({
      status: "failed",
      message: "Document Not Found"
    });
  }

  res.status(200).json({
    status: "success",
    data: {
      document
    }
  });
});

app.post('/api/v1/docs', (req, res) => {
  const newId = documents[documents.length - 1].id + 1;
  const newDocument = {id:newId, ...req.body};

  documents.push(newDocument);
  
  fs.writeFile(`${__dirname}/dev-data/data/docs.json`,
    JSON.stringify(documents),
    err => {
      res.status(201).json({
        status: "success",
        data: {
          document: newDocument
        },
      });
    },
  );
});

const port = 3000;
const server = app.listen(port, () => {
  console.log(`App running on port ${port}...`);
});

server.on("error", (err) => {
  console.error("Server failed to start:", err.message);
});
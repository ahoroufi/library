const fs = require('fs');
const documentsPath = `${__dirname}/../dev-data/data/docs.json`;
const documents = JSON.parse(fs.readFileSync(documentsPath));

exports.getAllDocuments = (req, res) => {
  console.log(req.requestTime);
  res.status(200).json({
    status: "success",
    requestedAt: req.requestTime,
    results: documents.length,
    data: {
      documents
    },
  });
}

exports.getDocument = (req, res) => { 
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
}

exports.createDocument = (req, res) => {
  const newId = documents[documents.length - 1].id + 1;
  const newDocument = {id:newId, ...req.body};

  documents.push(newDocument);
  
  fs.writeFile(documentsPath,
    JSON.stringify(documents),
    err => {
      if (err) {
        return res.status(500).json({
          status: "error",
          message: "Could not save document"
        });
      }

      res.status(201).json({
        status: "success",
        data: {
          document: newDocument
        },
      });
    },
  );
}

exports.updateDocument =  (req, res) => {
  const id = req.params.id * 1;
  const document = documents.find(doc => doc.id === id);
  if(!document) {
    return res.status(404).json({
      status: "failed",
      message: "Invalid ID!"
    });
  }
  res.status(200).json({
    status: "success",
    data: {
      document: '<Updated thru here...>'
    }
  })
}

exports.deleteDocument = (req, res) => {
  const id = req.params.id * 1;
  const document = documents.find(doc => doc.id === id);
  if(!document) {
    return res.status(404).json({
      status: "failed",
      message: "Invalid ID!"
    });
  }

  res.status(204).json({
    status: 'success',
    data: null
  })

}

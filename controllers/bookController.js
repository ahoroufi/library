const Book = require('../models/bookModel');

exports.getAllBooks = async (req, res) => {
  try {
    const allowdFilters = ['title', 'author', 'genre', 'isbn', 'available', 
      'year', 'minYear', 'maxYear', 'sort', 'order'];

    const yearFilters = ['year', 'minYear', 'maxYear'];

    const allowedSortFields = ['id', 'title', 'author', 'isbn', 'genre', 'year','total_copies',
      'available_copies'];
    
    const allowedOrders = ['asc', 'desc'];

    for (const key of Object.keys(req.query)){
      if(!allowdFilters.includes(key)){
        return res.status(400).json({
          status: 'bad request',
          message: `unsupported filter: ${key}`
        });
      }
      if(typeof req.query[key] !== 'string' || req.query[key].trim() === ''){
        return res.status(400).json({
          status: 'bad request',
          message: `invalid value for filter: ${key}` 
        });
      }
    }
    const {title, author, genre, isbn, available, year, minYear, maxYear, sort, order} = req.query;
    const filters = {title, author, genre, isbn, available, year, minYear, maxYear, sort, order};

    for (const key of yearFilters){
      if(req.query[key] !== undefined){
        const yearValue = Number(req.query[key]);
        if(!Number.isInteger(yearValue) || yearValue < 1 || yearValue > 32767){
          return res.status(400).json({
            status: 'bad request',
            message: `invalid value for ${key}`             
          });
        }
        filters[key] = yearValue;
      }
    }

    if(filters.minYear !== undefined && 
      filters.maxYear !== undefined && 
      filters.minYear > filters.maxYear
    ){
      return res.status(400).json({
        status: 'bad request',
        message: 'minYear cannot be greater than maxYear'
      });
    }
    
    if(filters.year !== undefined && 
      (filters.minYear !== undefined || filters.maxYear !== undefined)
    ){
      return res.status(400).json({
        status: 'bad request',
        message: 'cannot combine year with minYear or maxYear'
      });
    }

    if(filters.sort !== undefined && !allowedSortFields.includes(filters.sort)){
      return res.status(400).json({
        status: 'bad request',
        message: 'invalid sort field'
      });      
    }
    if(filters.order !== undefined && !allowedOrders.includes(filters.order)){
      return res.status(400).json({
        status: 'bad request',
        message: 'invalid sort order'
      });      
    }

    const books = await Book.getAll(filters);
    if(!books){
      return res.status(404).json({
        status: 'fail',
        message: 'no books avaiable'
      });
    }
    res.status(200).json({
      status: 'success',
      data: {
        books
      }
    });
  } catch(err){
    res.status(500).json({
      status: 'error',
      message: err.message
    });
  }
}

// exports.getBookById = async (req, res) => {
//   try {
//     const book = await Book.getById(Number(req.params.id));

//     if(!book){
//       return res.status(404).json({
//         status: 'fail',
//         message: 'Invalid ID'
//       });
//     }

//     res.status(200).json({
//       status: 'success',
//       data: {
//         book
//       }
//     })
//   } catch(err){
//     res.status(500).json({
//       status: 'error',
//       message: err.message
//     });
//   }
// };

// exports.getBookByTitle = async (req, res) => {
//   try {


//     const books = await Book.getByTitle(req.query.title);
//     if(!books){
//       res.status(500).json({
//         status: 'fail',
//         message: 'no books found'
//       });
//     }
//     res.status(200).json({
//       status: 'success',
//       data: {
//         books
//       }
//     });
//   }catch (err){
//       res.status(500).json({
//       status: 'error',
//       message: err.message
//     });
//   }

// }

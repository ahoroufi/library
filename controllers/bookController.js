const Book = require('../models/bookModel');

const {defaultPage, minPage, defaultLimit, minLimit, maxLimit } = require('../config/pagination');

exports.getAllBooks = async (req, res) => {
  try {
    const allowdFilters = ['title', 'author', 'genre', 'isbn', 'available', 
      'year', 'minYear', 'maxYear', 'sort', 'order', 'page', 'limit'];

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
    const {title, author, genre, isbn, available, year, minYear, maxYear, sort, order, page, limit} = req.query;
    const filters = {title, author, genre, isbn, available, year, minYear, maxYear, sort, order, page, limit};

    if (filters.available !== undefined && !['true', 'false'].includes(filters.available)) {
      return res.status(400).json({
        status: 'bad request',
        message: 'available must be true or false'
      });
    }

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

    filters.page = Number(page ?? defaultPage);
    filters.limit = Number(limit ?? defaultLimit);

    if (!Number.isSafeInteger(filters.page) || filters.page < minPage) {
      return res.status(400).json({
        status: 'bad request',
        message: `page must be an integer of at least ${minPage}`
      });
    }

    if (!Number.isSafeInteger(filters.limit) ||
      filters.limit < minLimit ||
      filters.limit > maxLimit
    ){
      return res.status(400).json({
        status: 'bad request',
        message: `limit must be between ${minLimit} and ${maxLimit}`
      });
    }

    if (!Number.isSafeInteger((filters.page - 1) * filters.limit)){
      return res.status(400).json({
        status: 'bad request',
        message: 'pagination offset is too large'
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

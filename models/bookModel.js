const pool = require('../database');

const {defaultPage, defaultLimit} = require('../config/pagination');

const allowedSortFields ={
  id: 'b.id',
  title: 'b.title',
  author: 'b.author',
  isbn: 'b.isbn',
  genre: 'b.genre',
  year: 'b.published_year',
  total_copies: 'total_copies',
  available_copies: 'available_copies'
};


exports.getAll = async (filters = {}, client = pool) => {

  let query = `
    SELECT 
      b.id,
      b.title,
      b.author,
      b.isbn,
      b.genre,
      b.published_year,
      b.description,
      b.cover_image_url,
      count(bc.id)::INTEGER as total_copies,
      count(bc.id) FILTER (WHERE bc.status = 'available')::INTEGER as available_copies
    FROM books as b
    LEFT JOIN book_copies as bc
      ON b.id = bc.book_id`;
  const values = [];
  const conditions = [];

  if(filters.title) {
    values.push(`%${filters.title}%`);
    conditions.push(`b.title ILIKE $${values.length}`)
  }
  if(filters.author){
    values.push(`%${filters.author}%`);
    conditions.push(`b.author ILIKE $${values.length}`)
  }
  if(filters.genre){
    values.push(`%${filters.genre}%`);
    conditions.push(`b.genre ILIKE $${values.length}`)    
  }
  if(filters.isbn){
    values.push(filters.isbn);
    conditions.push(`b.isbn = $${values.length}`)    
  }
  if(filters.year){
    values.push(filters.year);
    conditions.push(`b.published_year = $${values.length}`)
  }
  if(filters.minYear){
    values.push(filters.minYear);
    conditions.push(`b.published_year >= $${values.length}`)
  }
  if(filters.maxYear){
    values.push(filters.maxYear);
    conditions.push(`b.published_year <= $${values.length}`);  
  }

  if(conditions.length > 0) {
    query += ` WHERE ${conditions.join(" AND ")}`;
  }
  query += `
    GROUP BY b.id`;
  if(filters.available === 'true'){
    query += `
      HAVING COUNT(bc.id) FILTER (
        WHERE bc.status = 'available'
      ) > 0`
  }else if(filters.available === 'false'){
      query += `
      HAVING COUNT(bc.id) FILTER (
        WHERE bc.status = 'available'
      ) = 0`  
  }
  const sortField = Object.hasOwn(allowedSortFields, filters.sort)
    ? allowedSortFields[filters.sort] : 'b.title';
  
  const sortOrder = filters.order === 'desc' ? 'DESC' : 'ASC';
  query += ` ORDER BY ${sortField} ${sortOrder}, b.id ASC`;

  const page = filters.page ?? defaultPage;
  const limit = filters.limit ?? defaultLimit;
  const offset = (page - 1) * limit;
  values.push(limit);
  values.push(offset);

  query += ` LIMIT $${values.length - 1} OFFSET $${values.length}`;

  const result = await client.query(query, values);
  return result.rows;
}
/*
exports.getAll = async (client = pool) => readBooks({}, client);
exports.getById = async (id, client = pool) => readBooks({id}, client);
exports.getByTitle = async (title, client = pool) => readBooks({title},client)
*/

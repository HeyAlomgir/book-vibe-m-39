
import React from 'react';
import { AiFillStar } from 'react-icons/ai';

import { Link } from 'react-router';

const BookCard = ({book}) => {
  // console.log(book);
    return (
    <Link to={`/booksDetaisl/${book.bookId}`} className="card bg-base-100  shadow-sm">
  <figure className='p-8 bg-[#F3F3F3] rounded-2xl m-6 '>

    <img
      src={book.image}
      alt={book.bookName}
      className='h-64 w-44 rounded-xl shadow-xl transform rotate-[5deg]' />

  </figure>

  <div className="card-body">

    <div className='flex items-center gap-2'>
        {book.tags.map((tag,index) => (
            <div key={index} className="badge text-green-600 bg-green-100">{tag} </div>
        ))  
            
        }
    </div>


    <h2 className="card-title">
      {book.bookName}
      
    </h2>
    <p className='font-semibold text-lg'>{book.author}</p>
    
    <div className="card-actions  justify-between border-t border-gray-300 border-dashed pt-4 text-xl">
      <div className="font-semibold">{book.category}</div>
      <div className="flex  gap-2 items-center">{book.rating} <AiFillStar></AiFillStar>  </div>
    </div>
  </div>
</Link>
    );
};

export default BookCard;
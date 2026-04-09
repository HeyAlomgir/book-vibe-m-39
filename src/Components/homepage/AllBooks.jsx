
import React, { use } from 'react';
import BookCard from '../UI/BookCard';

const booksPromise =fetch('/booksData.json').then(res => res.json());

const AllBooks = () => {
    const books = use(booksPromise);
    return (
        <div  className='m-4'>
            <h1 className='text-4xl font-bold text-center'>Books</h1>


          <div className='container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10'>
              {
                books.map((book,index) => {
                    // console.log(book);
                    return (
                        <BookCard key={index} book={book}></BookCard>
                    )

                }
                    
                )
            }
          </div>
        </div>
    );
};

export default AllBooks;
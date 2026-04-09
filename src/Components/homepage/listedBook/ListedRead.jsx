import React, { useContext } from 'react';
import { BookContext } from '../../../Context/BookContextProvaider';
import BookCard from '../../UI/BookCard';

const ListedRead = () => {

    
      const {storeBook}=useContext(BookContext);
//   console.log(storeBook,wishList);

    if(storeBook.length === 0){
        return(
            <div className= 'h-96 bg-gray-100 flex items-center justify-center rounded-2xl shadow-2xl'>
                <h2 className='font-bold text-3xl'>No  list data found</h2>
            </div>
        )
    }
    return (
        <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10'>
            {
                storeBook.map((book ,index) => <BookCard key={index } book={book}></BookCard>)
            }
        </div>
    );
};

export default ListedRead;
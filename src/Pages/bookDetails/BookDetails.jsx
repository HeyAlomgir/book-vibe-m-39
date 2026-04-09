import React, { useContext } from 'react';
import { useLoaderData, useParams } from 'react-router';
import BookContextProvaider, { BookContext } from '../../Context/BookContextProvaider';





const BookDetails = () => {

    const {id} = useParams();
    // console.log(id);

    const books = useLoaderData();
    // console.log(books);

    const expectedBook = books.find(book => book.bookId == id);

  

    // console.log(expectedBook);
    const {author,rating
,bookName,category,image,totalPages,yearOfPublishing,review,tags,publisher}=expectedBook;


  const {handleMarkAsRead,storeBook,handleWisList}=useContext(BookContext);
  

    return (
        <div className=" grid grid-cols-1 md:grid-cols-2 card lg:card-side bg-base-100 shadow-sm container mx-auto mt-18 p-10 ">
  <figure className=' bg-[#F3F3F3] flex items-center justify-center p-12 rounded-2xl '>
    <img
      src={image}
      alt={bookName}
      className='h-96 w-auto shadow-xl rounded-sm ' />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{bookName}</h2>
    <h2 className="card-title">By : {author}</h2>
    <p className="py-2 border-y border-gray-300">{category}</p>
    <p className='font-bold'>Review : <span className='text-[#777777]'>{review}</span> </p>

      <div className='flex items-center gap-2'>
        {tags.map((tag,index) => (
            <div key={index} className="badge text-green-600 bg-green-100">Tag : {tag} </div>
        ))  
            
        }
    </div>

    <div className='bordr-t border-gray-300'>
        <p className='font-bold'>Number of Pages : <span className='text-[#777777]'>{totalPages}</span></p>
    </div>
    <div>
        <p className='font-bold'>Publisher : <span className='text-[#777777]'> {publisher}</span> </p>
    </div>
    <div>
        <p className='font-bold'>Year of Publishing  : <span className='text-[#777777]'> {yearOfPublishing}</span> </p>
    </div>
    <div>
        <p className='font-bold'>Rating : <span className='text-[#777777]'> {rating}  </span> </p>
    </div>
   
    <div className="flex gap-2">
      <button onClick={()=>handleMarkAsRead(expectedBook)} className="btn">Mark as Read</button>
      <button onClick={()=>handleWisList(expectedBook)} className="btn btn-primary">Add to  Wishlist</button>
    </div>
  </div>
</div>
    );
};

export default BookDetails;
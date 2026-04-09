import React, { Children, createContext, useState } from 'react';
import { toast } from 'react-toastify';

 export const BookContext = createContext();


const BookContextProvaider = ({children}) => {

    const [storeBook,setStoreBook]= useState([]);
    const [wishList,setWishList] = useState([]);

const handleMarkAsRead =(currentBook)=>{
    const isExisted = storeBook.find((book ) => book.bookId === currentBook.bookId);
    if(isExisted){
        toast.error("The book is alredy exist");
    }else{
        setStoreBook([...storeBook,currentBook]);
        toast.success(`${currentBook.bookName} is added to Read list`);
    }
    console.log(currentBook);
};

const handleWisList =(currentBook)=>{

    const isExistInReadList=storeBook.find(book => book.bookId === currentBook.bookId);

    if(isExistInReadList){
        toast.error("This book is already in Read List");
        return;

    }


    const isExisted =wishList.find(book => book.bookId === currentBook.bookId);
    if(isExisted){
        toast.error("The book is alredy exist");
    }else{
        setWishList([...wishList,currentBook])
        toast.success(`${currentBook.bookName} is added to WishList`)
    }
}

const data = {
    storeBook,setStoreBook,handleMarkAsRead,wishList,setWishList,handleWisList}


    return <BookContext.Provider value={data}>
        {children}
    </BookContext.Provider>
        
};

export default BookContextProvaider;
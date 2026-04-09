import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Homepage from "../Pages/HomePage/Homepage";
import Books from "../Pages/Books/Books";
import Erorrpage from "../Pages/Erorrpage/Erorrpage";
import BookDetails from "../Pages/bookDetails/BookDetails";

export const router = createBrowserRouter([
  {
  path:"/",
  Component:MainLayout,
  children:[
    {index:true, Component:Homepage},
     {
   path:"/books",
   Component:Books,
   },
   {
    path:"/booksDetaisl/:id",
    Component:BookDetails,
     loader:()=> fetch("/booksData.json"),
   }
  
  ],
  errorElement: <Erorrpage></Erorrpage>
 },



])
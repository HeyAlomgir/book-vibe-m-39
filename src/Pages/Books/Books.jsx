import React, {  } from 'react';
import { BookContext } from '../../Context/BookContextProvaider';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ListedRead from '../../Components/homepage/listedBook/ListedRead';
import ListedWish from '../../Components/homepage/listedBook/ListedWish';
const Books = () => {



    return (
        <div className='container mx-auto'>
                
               


    <Tabs>
    <TabList>
      <Tab>ReadList</Tab>
      <Tab>WishList</Tab>
    </TabList>

    <TabPanel>
     <ListedRead></ListedRead>
    </TabPanel>
    <TabPanel>
     <ListedWish></ListedWish>
    </TabPanel>
  </Tabs>
        </div>
    );
};

export default Books;
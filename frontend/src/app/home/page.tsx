import ChatComponent from '@/components/Chat/ChatComponent';
import Header from '@/components/Header/Header';
import React from 'react';


const Home = () => {
  return (
    <div className='flex justify-center items-center flex-col gap-5'>
        <Header />
        <ChatComponent />
    </div>
  )
}

export default Home;
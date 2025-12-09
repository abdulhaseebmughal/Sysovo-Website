import React from 'react';
import Header1 from '../Components/Header/Header1';
import Footer from '../Components/Footer/Footer';
import CustomCursor from '../Components/Common/CustomCursor';

const DefalultLayout = ({ children } : any ) => {
    return (
        <div className='main-page-area bg-color2'>
            <CustomCursor />
            <Header1></Header1>
            {children}
            <Footer></Footer>
        </div>
    );
};

export default DefalultLayout;
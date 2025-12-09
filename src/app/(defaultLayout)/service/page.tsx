// import Blog3 from '../../Components/Blog/Blog3';
import BreadCumb from '../../Components/Common/BreadCumb';
import Services4 from '../../Components/Services/Services4';
import WhyChoose1 from '../../Components/WhyChoose/WhyChoose1';
import React from 'react';

const page = () => {
  return (
    <div>
             <BreadCumb
                Title="Services"
                content="Explore Sysovo&apos;s professional digital services: SEO, web development, software development, social media marketing, and brand identity."
            ></BreadCumb>
            <WhyChoose1></WhyChoose1>
            <Services4></Services4>
            {/* <Blog3
                paddingTop="agenko-blog pb-80"
            ></Blog3> */}
    </div>
  );
};

export default page;
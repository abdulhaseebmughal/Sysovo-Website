import BreadCumb from '../../Components/Common/BreadCumb';
import Project4 from '../../Components/Project/Project4';
import React from 'react';

const page = () => {
  return (
    <div>
              <BreadCumb
                Title="Project"
                content="Explore our portfolio of success stories: from SEO growth campaigns to beautifully designed websites and powerful brand identities. See how Sysovo has helped businesses improve online visibility, drive organic traffic, and convert customers."
            ></BreadCumb> 
            <Project4></Project4>        
    </div>
  );
};

export default page;
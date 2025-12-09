import BreadCumb from '../../../Components/Common/BreadCumb';
import ProjectDetails from '../../../Components/ProjectDetails/ProjectDetails';
import React from 'react';

const page = () => {
  return (
    <div>
             <BreadCumb
                Title="Project Details"
                content="Sysovo empowers businesses with innovative digital marketing strategies & creative solutions"
            ></BreadCumb>   
            <ProjectDetails></ProjectDetails>       
    </div>
  );
};

export default page;
import React from "react";
import Breadcrumb from "react-bootstrap/Breadcrumb";


const Title = () => {
    return <div className="mb-4 mx-5">
        <Breadcrumb>
            <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
            <Breadcrumb.Item active>Title</Breadcrumb.Item>
          </Breadcrumb>

      </div>;
};

export default Title;

import React from "react";
import Breadcrumb from "react-bootstrap/Breadcrumb";

const Author = () => {
    return <div className="mb-4 mx-5">
    <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Author</Breadcrumb.Item>
      </Breadcrumb>

  </div>;
};

export default Author;

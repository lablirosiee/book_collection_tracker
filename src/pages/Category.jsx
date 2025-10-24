import React, { useEffect, useState } from "react";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import CategoryTable from "../components/CategoryTable";
import {Row, Col, Button} from 'react-bootstrap';
import axios from 'axios';

const Category = () => {

  const [categoryData, setCategoryData] = useState([])
// fetch data from the server
  useEffect(()=>{
    axios.get('http://localhost:3005/api/category').then((response)=>{
      console.log(response);
      setCategoryData(response.data)
    })
  },[])
  return (
    <div className="mb-4 mx-5">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Category</Breadcrumb.Item>
      </Breadcrumb>
      <div className="mb-3 center">
        <h3> List of Categories </h3>
      </div>
      {/* Add Category*/}
      <Row>
        <Col md={{spam:4, offset:8}}>
       <div className="d-grid mb-3">
         <Button variant ="success"> Add Category </Button>
       </div>
        </Col> 

      </Row>
      {/* Category Table*/ }
      <CategoryTable categoryData={categoryData}/>
    </div>
  );
};

export default Category;

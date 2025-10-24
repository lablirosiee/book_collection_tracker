import React, { useEffect, useState } from 'react'
import Breadcrumb from "react-bootstrap/Breadcrumb";
import BookListTable from '../components/BookListTable';
import {Row, Col, Button} from 'react-bootstrap';
import axios from 'axios';

const BookList = () => {

  const [booklistData, setbooklistData] = useState([])
  useEffect(()=>{
    axios.get('http://localhost:3005/api/category').then((response)=>{
      console.log(response);
      setbooklistData(response.data)
    })
  },[])
  return (
    <div className="mb-4 mx-5">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Booklist</Breadcrumb.Item>
      </Breadcrumb>
    <div className='mb-3 center'>
      <h3> List of Books </h3>
    </div>
    {/* Add Book */}
    <Row>
    <Col md={{spam:4, offset:8}}>
    <div className='d-grid mb-3'> 
      <Button variant ="success"> Add Book</Button>
    </div>
    
    </Col>

    </Row>
      {/* Book Table */}
      <BookListTable booklistData = {booklistData}/>
      
      </div>
  )
}

export default BookList
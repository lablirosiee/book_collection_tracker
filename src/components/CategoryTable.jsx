import React from 'react'
import Table from 'react-bootstrap/Table';

const CategoryTable = ({categoryData}) => {
  return (
   <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>No.</th>
          <th>Category Name</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {categoryData.map((category, key)=>{
            return (
                 <tr key ={key}>
          <td>{category.id}</td>
          <td>{category.categoryname}</td>
          <td>
              <Button variant = "outline-success">Delete</Button>
              <Button variant = "outline-warning">Edit</Button>
          </td>
        </tr>
            )
        })}
      </tbody>
    </Table>
  )
}

export default CategoryTable
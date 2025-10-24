import React from 'react'
import Table from 'react-bootstrap/Table';

const BookListTable = ({booklistData}) => {
  return (
     <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>No.</th>
          <th>Title</th>
          <th>Author</th>
          <th>Genre</th>
          <th>Year Publish</th>
          <th>ISBN</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {booklistData.map((book, key)=>{
            return (
                 <tr key ={key}>
          <td>{book.id}</td>
          <td>{book.title}</td>
          <td>{book.author}</td>
          <td>{book.genre}</td>
          <td>{book.yearpublish}</td>
          <td>{book.isbn}</td>
          <td>{book.status}</td>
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

export default BookListTable
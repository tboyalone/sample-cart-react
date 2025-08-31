import React from 'react'
import { ListGroup , Button, Badge} from 'react-bootstrap'
import {Container, Row, Col} from 'react-bootstrap'



const Cart = ({ cartItems, quantity}) => {

const totalPrice = () => {
  let total = 0;
  cartItems.forEach((item) => {
    total += item.price;
  });
  return total;
};

  return (
    <Container>
      <Row className="text-start">
        <h2 className="mb-4">Shopping Cart</h2>
      </Row>
      {cartItems.length === 0 ? (
        <div>Your Cart is Empty</div>
      ) : (
        <Row className="text-start">
          {cartItems.map((item, index) => {
            return (
              <ListGroup className="mt-3 mb-3 p-3 border" key={index}>
                <Row className="mb-3">
                  {cartItems.length > 1 ? "Products" : "Product"}
                  <ListGroup.Item className="text-center">
                    {item.title}{" "}
                    <Badge bg="success text-white fw-bold fs-6">
                      ${item.price}
                    </Badge>
                  </ListGroup.Item>
                </Row>
              </ListGroup>
            );
          })}
        </Row>
      )}
      <Row>
        <ListGroup.Item className="text-start">
          Quantity: {quantity}
        </ListGroup.Item>
      </Row>
      {cartItems.length > 0 ? (
        <ListGroup>
          <Row className="mb-3 mt-3">
            <ListGroup.Item className="text-center">
              <span className="fw-bold">Total Price:</span>{" "}
              <Badge bg="success text-white fw-bold fs-6">
                ${totalPrice()}
              </Badge>
            </ListGroup.Item>
          </Row>
          <Row>
            <Button className="btn btn-primary w-100">Checkout</Button>
          </Row>
        </ListGroup>
      ) : (
        ""
      )}
    </Container>
  );
}

export default Cart

import React, { useState } from 'react'
import Cart from './components/Cart'
import ProductCard from './components/ProductCard'
import { Col, Container, Row } from 'react-bootstrap'
import products from './components/Products'


const App = () => {

 const [cartItems, setCartItems] = useState([]) 
 const [quantity, setQuantity] = useState(0)

  return (
    <Container className="mt-5">
      <Row className="mb-4">
        <h1 className="text-center  mb-4">Product Store</h1>
        <Col md={9} className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {products.map((product) => {
            return (
              <ProductCard
                title={product.title}
                brand={product.brand}
                category={product.category}
                description={product.description}
                image={product.image}
                price={product.price}
                rating={product.rating}
                onAdd={() => setCartItems([...cartItems, product])}
              />
            );
          })}
        </Col>
        <Col md={3} className="">
          <Cart
            cartItems={cartItems}
            quantity={() => setQuantity(quantity + 1)}
          />
        </Col>
      </Row>
    </Container>
  );
}

export default App

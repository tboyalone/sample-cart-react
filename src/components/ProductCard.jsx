import React from 'react'
import { Card , Button} from 'react-bootstrap';
import { Container, Row, Col } from 'react-bootstrap'
import { Collapse, Anchor } from 'react-bootstrap';

  const textTruncateDesc = {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: 3,
    WebkitBoxOrient: 'vertical'
  }

  const textTruncateOpen = {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: 9,
    WebkitBoxOrient: 'vertical'
  }

  const textTruncateTitle = {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: 3,
    WebkitBoxOrient: 'vertical'
  }
const ProductCard = ({title, brand, category, description, image, price, rating, onAdd}) => {

  const [open, setOpen] = React.useState(false);

return (
  
  <Container className="mt-1 mb-1">
   
      <Card
        className="m-3 border shadow p-3 mb-5 bg-body rounded hover:scale-105 duration-300 ease-in-out cursor-pointer hover:transition"
        style={{ width: "16rem" }}
      >
        <Card.Img variant="top" src={image} />
        <Card.Body className="text-center mb-4 mt-4 border p-3">
          <Card.Title className="text-start fw-bold" style={textTruncateTitle}>
            {title}
          </Card.Title>
          <Row className="mb-2 mt-2">
            <Row>
              <Card.Text className="text-start fw-bold">
                Brand: {brand}
              </Card.Text>
            </Row>
            <Row>
              <Card.Text className="text-start fw-bold">
                Category: {category}
              </Card.Text>
            </Row>
          </Row>
          <Row>
            <Collapse
              className="text-start p-2 border mb-3 rounded mt-3"
              in={open}
            >
              <div id="example-collapse-text">{description}</div>
            </Collapse>
            <a
              className=""
              href=""
              onClick={(id) => {
                setOpen(!open);
                id.preventDefault();
              }}
              aria-controls="example-collapse-text"
              aria-expanded={open}
            >
              Read More
            </a>
          </Row>
          <Row>
            <Col md={6}>
              <Card.Text className="text-start fw-bold">
                Price: ${price}
              </Card.Text>
            </Col>
            <Col md={6}>
              <Card.Text>Rating: {rating} ⭐</Card.Text>
            </Col>
          </Row>
        </Card.Body>
        <Button variant="primary" onClick={onAdd}>Add to Cart</Button>
      </Card>
  </Container>
);
  
  }


export default ProductCard

import { Container, Row, Col, Card } from "react-bootstrap";
import fantasy from "../data/fantasy.json";

function Cards() {
    return (
        <Container>
            <Row className="g-4">
                {fantasy.map((book) => (
                    <Col key={book.asin} xs={12} sm={6} md={4} lg={3}>
                        <Card className="h-100">
                            <Card.Img variant="top" src={book.img} className="book-img"/>

                            <Card.Body>
                                <Card.Title>{book.title}</Card.Title>
                                <Card.Text>{book.price} €</Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
}

export default Cards;
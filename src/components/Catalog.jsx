import { Component } from "react";
import { Row, Col, Card, Button, ButtonGroup } from "react-bootstrap";
import fantasy from "../data/fantasy.json";

const euro = new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
});

class Catalog extends Component {
    state = {
        order: 'asc',
    };

    render() {
        const price = fantasy.toSorted((a, b) => {
            if (this.state.order === 'asc') {
                return a.price - b.price;
            } else if (this.state.order === 'desc') {
                return b.price - a.price;
            } else {
                return a.title.localeCompare(b.title);
            }
        }
        );

        return (
            <section className='mt-4'>
                <ButtonGroup className='mb-3'>
                    <Button
                        variant={
                            this.state.order === 'alf' ? 'dark' : 'outline-dark'
                        }
                        onClick={() => this.setState({ order: 'alf' })}
                    >
                        Titolo
                    </Button>
                    <Button
                        variant={
                            this.state.order === 'asc' ? 'dark' : 'outline-dark'
                        }
                        onClick={() => this.setState({ order: 'asc' })}
                    >
                        Prezzo ↑
                    </Button>
                    <Button
                        variant={
                            this.state.order === 'desc'
                                ? 'dark'
                                : 'outline-dark'
                        }
                        onClick={() => this.setState({ order: 'desc' })}
                    >
                        Prezzo ↓
                    </Button>
                </ButtonGroup>

                <Row className="g-4 mt-2">
                    {price.map((book) => (
                        <Col key={book.asin} xs={12} sm={6} md={4} lg={3}>
                            <Card className="h-100">
                                <Card.Img
                                    variant="top"
                                    src={book.img}
                                    className="book-img"
                                />
                                <Card.Body>
                                    <Card.Title>{book.title}</Card.Title>
                                    <Card.Text>
                                        {euro.format(book.price)}
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </section>
        );
    }
}

export default Catalog;
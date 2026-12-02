import { Component } from "react";
import BookFilters from "./BookFilters";
import { Row, Col, Card } from "react-bootstrap";
import fantasy from "../data/fantasy.json";

const euro = new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
});

class Catalog extends Component {
    state = {
        order: 'asc',
        query: '',
        maxPrice: 'all'
    };

    render() {
        const textSearch = this.state.query.trim().toLowerCase();
        const selectedBook = fantasy.filter((item) => item.title.toLowerCase().includes(textSearch));
        const filteredBooks = selectedBook.filter((item) => {
            if (this.state.maxPrice === 'all') {
                return true;
            } else {
                return item.price <= Number(this.state.maxPrice);
            }
        });

        const price = filteredBooks.toSorted((a, b) => {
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
                <BookFilters
                    //button group
                    order={this.state.order}
                    changeOrder={(value) => this.setState({ order: value })}

                    //search
                    query={this.state.query}
                    changeQuery={(value) => this.setState({ query: value })}

                    //select
                    maxPrice= {this.state.maxPrice}
                    changeMaxPrice= {(value) => this.setState({ maxPrice: value })}
                />
                <p className="text-muted"> {price.length} libri trovati </p>
                <Row className="g-4">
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
import { Component } from "react";
import { APIURL, TOKEN } from "../data/api";
import { Spinner, Alert } from "react-bootstrap";
import CommentList from "./CommentList";

class GetComment extends Component {
    state = {
        comments: [],
        isLoading: false,
        fetchError: null,
    };

    async componentDidMount() {
        this.setState({ isLoading: true, fetchError: null });

        try {
            const response = await fetch(APIURL + this.props.asin, {
                headers: {
                    Authorization: `Bearer ${TOKEN}`,
                },
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const data = await response.json();
            this.setState({ comments: data });

        } catch (err) {
            this.setState({ fetchError: err.message });
        } finally {
            this.setState({ isLoading: false })
        }
    }

    render() {
        return (
            <div>
                <h4>Recensioni</h4>

                {this.state.isLoading && (<Spinner animation="border" variant="primary" />)} {/*se il caricamento è in corso, mostra lo spinner*/}

                {this.state.fetchError && (<Alert variant="danger"> {this.state.fetchError}</Alert>)} {/*se è presente un errore, mostra l'alert*/}

                {!this.state.isLoading && !this.state.fetchError && (<CommentList comments={this.state.comments} />)} {/*se il caricamento è terminato e non ci sono errori, mostra la lista delle recensioni */}

            </div>
        );
    }
}

export default GetComment;
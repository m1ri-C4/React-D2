import { Button, Modal } from "react-bootstrap";
import GetComment from "./GetComment";

function BookModal({ show, handleClose, book }) {
    return (
        <Modal
            show={show} // controlla la visibiltà della modale 
            onHide={handleClose} // gestisce la chiusura della modale 
            size="lg"
            aria-labelledby="contained-modal-title-vcenter"
            centered
        >
            <Modal.Header closeButton>
                <Modal.Title id="contained-modal-title-vcenter">
                    {book?.title}
                </Modal.Title>
            </Modal.Header>

            <Modal.Body>
                {book && <GetComment asin={book.asin} />}
            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                    Chiudi
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default BookModal;
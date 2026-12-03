import { Button, Modal } from "react-bootstrap";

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
                <h4>Recensioni</h4>
                <p>Qui inseriremo le recensioni del libro.</p>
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
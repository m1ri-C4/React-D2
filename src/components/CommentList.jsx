import { ListGroup, Button } from "react-bootstrap";

function CommentList({ comments, deleteComment}) {
    return (
        <ListGroup>
            {comments.length === 0 ? (
                <p>Non ci sono ancora recensioni</p>
            ) : (
                comments.map((item) => (
                    <ListGroup.Item key={item._id}>
                        <div className="d-flex justify-content-between align-items-center">

                            <div>
                                <p>{item.comment}</p>
                                <p>{item.rate}/5</p>
                                <small>{item.author}</small>
                            </div>

                            <Button variant="outline-danger" size="sm"  onClick={() => deleteComment(item._id)}> Elimina</Button>
                        </div>
                    </ListGroup.Item>
                ))
            )}
        </ListGroup>
    );
}

export default CommentList;
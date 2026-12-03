import { ListGroup } from "react-bootstrap";

function CommentList({ comments }) {
    return (
        <ListGroup>
           {comments.length === 0 ? (
            <p>Non ci sono ancora recensioni</p>
        ) : (
            comments.map((item) => (
                <ListGroup.Item key={item._id}>
                    <p>{item.comment}</p>
                    <p>{item.rate}/5</p>
                    <small>{item.author}</small>
                </ListGroup.Item>
            ))
        )}
        </ListGroup>
    );
}

export default CommentList;
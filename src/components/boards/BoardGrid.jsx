import { Row, Col } from "antd";
import BoardCard from "./BoardCard";

function BoardGrid({ boards }) {
  return (
    <Row gutter={[16, 16]}>
      {boards.map((board) => (
        <Col key={board.id} xs={24} sm={12} md={8} lg={6}>
          <BoardCard board={board} />
        </Col>
      ))}
    </Row>
  );
}

export default BoardGrid;

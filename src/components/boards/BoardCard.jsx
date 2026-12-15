import { Card, Typography } from "antd";
import { Link } from "react-router-dom";

const { Title } = Typography;

function BoardCard({ board }) {
  return (
    <Link to={`/boards/${board.id}`}>
      <Card
        hoverable
        style={{
          backgroundColor: board.prefs?.backgroundColor || "#64748b",
          color: "white",
          minHeight: "140px",
        }}
      >
        <Title level={4} style={{ color: "white" }}>
          {board.name}
        </Title>
      </Card>
    </Link>
  );
}

export default BoardCard;

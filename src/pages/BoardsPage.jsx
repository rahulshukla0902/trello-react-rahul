import { useEffect, useState } from "react";
import { Typography, Spin, Alert, Empty, Button, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";

import { getBoards, createBoard } from "../api/boardApi";
import BoardGrid from "../components/boards/BoardGrid";
import CreateBoardModal from "../components/boards/CreateBoardModal";

const { Title } = Typography;

function BoardsPage() {
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    const fetchBoards = async () => {
      try {
        const data = await getBoards();
        setBoards(data);
      } catch (error) {
        setError("Unable to fetch boards. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchBoards();
  }, []);

  const handleCreateBoard = async (boardData) => {
    setCreating(true);

    try {
      const newBoard = await createBoard(boardData);

      setBoards((prevBoards) => [...prevBoards, newBoard]);

      message.success("Board created successfully!");

      return true;
    } catch (error) {
      message.error("Unable to create board. Please try again.");

      return false;
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return <Spin size="large" description="Loading..." fullscreen />;
  }

  if (error) {
    return <Alert title={error} type="error" />;
  }

  return (
    <>
      <title>Boards Page</title>
      <div style={{ padding: "24px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
          }}
        >
          <Title level={2} style={{ margin: 0 }}>
            My Boards
          </Title>

          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setModalOpen(true)}
          >
            Create Board
          </Button>
        </div>

        {boards.length === 0 ? (
          <Empty description="No boards found" />
        ) : (
          <BoardGrid boards={boards} />
        )}

        <CreateBoardModal
          open={modalOpen}
          onCancel={() => setModalOpen(false)}
          onCreate={handleCreateBoard}
          loading={creating}
        />
      </div>
    </>
  );
}

export default BoardsPage;

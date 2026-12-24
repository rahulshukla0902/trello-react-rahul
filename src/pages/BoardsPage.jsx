import { useEffect, useState } from "react";
import { Typography, Spin, Alert, Empty, Button, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import BoardGrid from "../components/boards/BoardGrid";
import CreateBoardModal from "../components/boards/CreateBoardModal";
import { useDispatch, useSelector } from "react-redux";
import { addBoard, fetchBoards } from "../redux/slices/boardsSlice";

const { Title } = Typography;

function BoardsPage() {
  const dispatch = useDispatch();

  const { boards, error, loading, creating } = useSelector(
    (state) => state.boards,
  );

  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchBoards());
  }, [dispatch]);

  const handleCreateBoard = async (boardData) => {
    try {
      await dispatch(addBoard(boardData)).unwrap();

      message.success("Board created successfully!");

      return true;
    } catch (error) {
      message.error("Unable to create board. Please try again.");
      return false;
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
      <title>Home</title>
      <div style={{ padding: "24px", background: "#f3f4f6", height: "88vh" }}>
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

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Typography, Spin, Alert, Empty } from "antd";
import { getBoard } from "../api/boardApi";
import { getLists, createList, archiveList } from "../api/listApi";
import { message } from "antd";
import BoardList from "../components/lists/BoardList";
import { getCards, createCard, deleteCard } from "../api/cardApi";
import CardDetailsModal from "../components/cards/CardDetailsModal";
import CreateListForm from "../components/lists/CreateListForm";

import { useDispatch, useSelector } from "react-redux";
import {
  addCard,
  addList,
  archiveBoardList,
  clearBoard,
  fetchBoardData,
  removeCard,
} from "../redux/slices/boardSlice";

const { Title } = Typography;

function BoardPage() {
  const dispatch = useDispatch();

  const { boardId } = useParams();

  const {
    board,
    lists,
    loading,
    error,

    creatingList,
    archivingListId,
    creatingCardListId,
    deletingCardId,
  } = useSelector((state) => state.board);

  const [selectedCard, setSelectedCard] = useState(null);

  useEffect(() => {
    dispatch(fetchBoardData(boardId));

    return () => {
      dispatch(clearBoard());
    };
  }, [dispatch, boardId]);

  const handleCreateList = async (listName) => {
    try {
      const newList = await dispatch(
        addList({ boardId, name: listName }),
      ).unwrap();

      message.success("List created successfully!");

      return true;
    } catch (error) {
      message.error("Unable to create list. Please try again.");

      return false;
    }
  };

  const handleArchiveList = async (listId) => {
    try {
      await dispatch(archiveBoardList(listId)).unwrap();

      message.success("List archived successfully!");
    } catch (error) {
      message.error("Unable to archive list. Please try again.");
    }
  };

  const handleCreateCard = async (listId, cardName) => {
    try {
      await dispatch(addCard({ listId, name: cardName })).unwrap();

      message.success("Card created successfully!");

      return true;
    } catch (error) {
      message.error("Unable to create card. Please try again.");

      return false;
    }
  };

  const handleDeleteCard = async (listId, cardId) => {
    try {
      await dispatch(removeCard({ listId, cardId })).unwrap();

      message.success("Card deleted successfully!");
    } catch (error) {
      message.error("Unable to delete card. Please try again.");
    }
  };

  if (loading) {
    return <Spin size="large" description="Loading..." fullscreen />;
  }

  if (error) {
    return <Alert title={error} type="error" />;
  }

  if (!board) {
    return (
      <>
        <title>Loading...</title>
        <div style={{ padding: "24px" }}>
          <Title level={2}>Loading...</Title>
        </div>
      </>
    );
  }

  return (
    <>
      <title>{board.name}</title>
      <div style={{ padding: "24px", background: "#e5e7eb", height: "100vh" }}>
        <Title level={2}>{board.name}</Title>

        {lists.length === 0 ? (
          <>
            <CreateListForm
              onCreate={handleCreateList}
              loading={creatingList}
            />
            <Empty description="This board has no lists yet" />
          </>
        ) : (
          <BoardList
            lists={lists}
            creatingList={creatingList}
            onCreateList={handleCreateList}
            onArchiveList={handleArchiveList}
            archivingListId={archivingListId}
            onCreateCard={handleCreateCard}
            creatingCardListId={creatingCardListId}
            onDeleteCard={handleDeleteCard}
            deletingCardId={deletingCardId}
            onCardClick={setSelectedCard}
          />
        )}

        <CardDetailsModal
          card={selectedCard}
          onClose={() => setSelectedCard(null)}
        />
      </div>
    </>
  );
}

export default BoardPage;

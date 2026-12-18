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

const { Title } = Typography;

function BoardPage() {
  const { boardId } = useParams();

  const [board, setBoard] = useState(null);
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [creatingList, setCreatingList] = useState(false);
  const [archivingListId, setArchivingListId] = useState(null);
  const [creatingCardListId, setCreatingCardListId] = useState(null);
  const [deletingCardId, setDeletingCardId] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);

  useEffect(() => {
    const fetchBoardData = async () => {
      setLoading(true);
      setError("");

      try {
        const [boardData, listsData] = await Promise.all([
          getBoard(boardId),
          getLists(boardId),
        ]);

        const listsWithCards = await Promise.all(
          listsData.map(async (list) => {
            const cards = await getCards(list.id);

            return {
              ...list,
              cards,
            };
          }),
        );

        setBoard(boardData);
        setLists(listsWithCards);
      } catch (error) {
        setError("Unable to load this board. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchBoardData();
  }, [boardId]);

  const handleCreateList = async (listName) => {
    setCreatingList(true);

    try {
      const newList = await createList(boardId, listName);

      setLists((prevLists) => [...prevLists, newList]);

      message.success("List created successfully!");

      return true;
    } catch (error) {
      message.error("Unable to create list. Please try again.");

      return false;
    } finally {
      setCreatingList(false);
    }
  };

  const handleArchiveList = async (listId) => {
    setArchivingListId(listId);

    try {
      await archiveList(listId);

      setLists((prevLists) => prevLists.filter((list) => list.id !== listId));

      message.success("List archived successfully!");
    } catch (error) {
      message.error("Unable to archive list. Please try again.");
    } finally {
      setArchivingListId(null);
    }
  };

  const handleCreateCard = async (listId, cardName) => {
    setCreatingCardListId(listId);

    try {
      const newCard = await createCard(listId, cardName);

      setLists((prevLists) =>
        prevLists.map((list) =>
          list.id === listId
            ? {
                ...list,
                cards: [...(list.cards || []), newCard],
              }
            : list,
        ),
      );

      message.success("Card created successfully!");

      return true;
    } catch (error) {
      message.error("Unable to create card. Please try again.");

      return false;
    } finally {
      setCreatingCardListId(null);
    }
  };

  const handleDeleteCard = async (listId, cardId) => {
    setDeletingCardId(cardId);

    try {
      await deleteCard(cardId);

      setLists((prevLists) =>
        prevLists.map((list) =>
          list.id === listId
            ? {
                ...list,
                cards: list.cards.filter((card) => card.id !== cardId),
              }
            : list,
        ),
      );

      message.success("Card deleted successfully!");
    } catch (error) {
      message.error("Unable to delete card. Please try again.");
    } finally {
      setDeletingCardId(null);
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
      <div style={{ padding: "24px" }}>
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

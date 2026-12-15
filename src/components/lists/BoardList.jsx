import CreateListForm from "./CreateListForm";
import ListColumn from "./ListColumn";

function BoardList({
  lists,
  onCreateList,
  creatingList,
  onArchiveList,
  archivingListId,
  onCreateCard,
  creatingCardListId,
  onDeleteCard,
  deletingCardId,
  onCardClick,
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        overflowX: "auto",
        alignItems: "flex-start",
        paddingBottom: 16,
      }}
    >
      {lists.map((list) => (
        <ListColumn
          key={list.id}
          list={list}
          onArchive={onArchiveList}
          archiving={archivingListId === list.id}
          onCreateCard={onCreateCard}
          creatingCard={creatingCardListId === list.id}
          onDeleteCard={onDeleteCard}
          deletingCardId={deletingCardId}
          onCardClick={onCardClick}
        />
      ))}

      <CreateListForm onCreate={onCreateList} loading={creatingList} />
    </div>
  );
}

export default BoardList;

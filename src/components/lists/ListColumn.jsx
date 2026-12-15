import { Card, Typography, Popconfirm, Button, Empty } from "antd";
import { InboxOutlined } from "@ant-design/icons";
import CreateCardForm from "../cards/CreateCardForm";
import CardItem from "../cards/CardItem";

const { Title } = Typography;

function ListColumn({
  list,
  onArchive,
  archiving,
  onCreateCard,
  creatingCard,
  onDeleteCard,
  deletingCardId,
  onCardClick,
}) {
  return (
    <Card
      style={{
        width: 280,
        minWidth: 280,
        backgroundColor: "#f1f2f4",
        borderRadius: 12,
      }}
      styles={{
        body: {
          padding: 12,
        },
      }}
    >
      <Title level={5} style={{ margin: 0 }}>
        {list.name}
      </Title>

      <Popconfirm
        title="Archive this list?"
        description="You can restore it later from Trello's archived lists."
        onConfirm={() => onArchive(list.id)}
        okText="Archive"
        cancelText="Cancel"
      >
        <Button
          type="text"
          size="small"
          icon={<InboxOutlined />}
          loading={archiving}
          title="Archive list"
        />
      </Popconfirm>
      <div>
        {list.cards?.length > 0 ? (
          list.cards.map((card) => (
            <CardItem
              key={card.id}
              card={card}
              onDelete={(cardId) => onDeleteCard(list.id, cardId)}
              deleting={deletingCardId === card.id}
              onClick={() => onCardClick(card)}
            />
          ))
        ) : (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="No cards"
            style={{ margin: "12px 0" }}
          />
        )}
      </div>

      <CreateCardForm
        onCreate={(cardName) => onCreateCard(list.id, cardName)}
        loading={creatingCard}
      />
    </Card>
  );
}

export default ListColumn;

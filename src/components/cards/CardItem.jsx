import { Card, Typography, Popconfirm, Button } from "antd";
import { DeleteOutlined } from "@ant-design/icons";

const { Text } = Typography;

export default function CardItem({ card, onDelete, deleting, onClick }) {
  return (
    <Card
      size="small"
      hoverable
      onClick={onClick}
      style={{
        backgroundColor: "#ffffff",
        borderRadius: 8,
        marginBottom: 10,
        cursor: "pointer",
      }}
      styles={{
        body: {
          padding: 12,
        },
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 8,
        }}
      >
        <Text strong>{card.name}</Text>

        <Popconfirm
          title="Delete this card?"
          description="This action cannot be undone."
          onConfirm={(event) => {
            event?.stopPropagation();
            onDelete(card.id);
          }}
          onCancel={(event) => event?.stopPropagation()}
          okText="Delete"
          cancelText="Cancel"
          okButtonProps={{ danger: true }}
        >
          <Button
            type="text"
            danger
            size="small"
            icon={<DeleteOutlined />}
            loading={deleting}
            title="Delete card"
            onClick={(event) => event.stopPropagation()}
          />
        </Popconfirm>
      </div>
    </Card>
  );
}

import { useState } from "react";
import { Input, Button } from "antd";
import { PlusOutlined, CloseOutlined } from "@ant-design/icons";

function CreateCardForm({ onCreate, loading }) {
  const [showForm, setShowForm] = useState(false);
  const [cardName, setCardName] = useState("");

  const handleSubmit = async () => {
    const trimmedName = cardName.trim();

    if (!trimmedName) {
      return;
    }

    const success = await onCreate(trimmedName);

    if (success) {
      setCardName("");
      setShowForm(false);
    }
  };

  if (!showForm) {
    return (
      <Button
        type="text"
        block
        icon={<PlusOutlined />}
        onClick={() => setShowForm(true)}
        style={{
          justifyContent: "flex-start",
          marginTop: 4,
        }}
      >
        Add a card
      </Button>
    );
  }

  return (
    <div style={{ marginTop: 8 }}>
      <Input.TextArea
        autoFocus
        placeholder="Enter a title for this card..."
        value={cardName}
        onChange={(e) => setCardName(e.target.value)}
        autoSize={{ minRows: 2, maxRows: 4 }}
        disabled={loading}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginTop: 8,
        }}
      >
        <Button
          type="primary"
          onClick={handleSubmit}
          loading={loading}
          disabled={!cardName.trim()}
        >
          Add Card
        </Button>

        <Button
          type="text"
          icon={<CloseOutlined />}
          onClick={() => {
            setCardName("");
            setShowForm(false);
          }}
          disabled={loading}
        />
      </div>
    </div>
  );
}

export default CreateCardForm;

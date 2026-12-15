import { useState } from "react";
import { Input, Button, Card } from "antd";
import { PlusOutlined, CloseOutlined } from "@ant-design/icons";

function CreateListForm({ onCreate, loading }) {
  const [showForm, setShowForm] = useState(false);
  const [listName, setListName] = useState("");

  const handleSubmit = async () => {
    const trimmedName = listName.trim();

    if (!trimmedName) {
      return;
    }

    const success = await onCreate(trimmedName);
    if (success) {
      setListName("");
      setShowForm(false);
    }
  };

  if (!showForm) {
    return (
      <Button
        type="default"
        icon={<PlusOutlined />}
        onClick={() => setShowForm(true)}
        style={{
          minWidth: 280,
          height: 52,
          justifyContent: "flex-start",
          backgroundColor: "rgba(255, 255, 255, 0.6)",
        }}
      >
        Add another list
      </Button>
    );
  }

  return (
    <Card
      style={{
        minWidth: 280,
        width: 280,
        backgroundColor: "#f1f2f4",
        borderRadius: 12,
      }}
      styles={{
        body: {
          padding: 12,
        },
      }}
    >
      <Input
        autoFocus
        placeholder="Enter list name..."
        value={listName}
        onChange={(e) => setListName(e.target.value)}
        onPressEnter={handleSubmit}
        disabled={loading}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginTop: 10,
        }}
      >
        <Button
          type="primary"
          onClick={handleSubmit}
          loading={loading}
          disabled={!listName.trim()}
        >
          Add List
        </Button>

        <Button
          type="text"
          icon={<CloseOutlined />}
          onClick={() => {
            setListName("");
            setShowForm(false);
          }}
          disabled={loading}
        />
      </div>
    </Card>
  );
}

export default CreateListForm;

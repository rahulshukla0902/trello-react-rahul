import { useEffect, useState } from "react";
import {
  Modal,
  Typography,
  Spin,
  Empty,
  Alert,
  List,
  Input,
  Button,
  Popconfirm,
  Space,
  message,
  Checkbox,
} from "antd";

import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";

import {
  getChecklists,
  createChecklist,
  deleteChecklist,
} from "../../api/checklistApi";

import {
  createCheckitem,
  deleteCheckitem,
  updateCheckitemState,
} from "../../api/checkitemApi";

const { Title, Text } = Typography;

function CardDetailsModal({ card, onClose }) {
  const [checklists, setChecklists] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [checklistName, setChecklistName] = useState("");
  const [checkitemInputs, setCheckitemInputs] = useState({});

  const [creating, setCreating] = useState(false);
  const [creatingItemId, setCreatingItemId] = useState(null);
  const [deletingChecklistId, setDeletingChecklistId] = useState(null);
  const [deletingCheckitemId, setDeletingCheckitemId] = useState(null);
  const [updatingCheckitemId, setUpdatingCheckitemId] = useState(null);

  useEffect(() => {
    if (!card) return;

    const fetchChecklists = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await getChecklists(card.id);
        setChecklists(data);
      } catch (error) {
        console.error(error);
        setError("Unable to load checklists.");
      } finally {
        setLoading(false);
      }
    };

    fetchChecklists();
  }, [card]);

  // Create a checklist
  const handleCreate = async () => {
    const trimmedName = checklistName.trim();

    if (!trimmedName) return;

    setCreating(true);

    try {
      const newChecklist = await createChecklist(card.id, trimmedName);

      setChecklists((prev) => [...prev, newChecklist]);
      setChecklistName("");

      message.success("Checklist created!");
    } catch (error) {
      console.error(error);
      message.error("Unable to create checklist.");
    } finally {
      setCreating(false);
    }
  };

  // Delete a checklist
  const handleDeleteChecklist = async (checklistId) => {
    setDeletingChecklistId(checklistId);

    try {
      await deleteChecklist(card.id, checklistId);

      setChecklists((prev) => prev.filter((item) => item.id !== checklistId));

      message.success("Checklist deleted!");
    } catch (error) {
      console.error(error);
      message.error("Unable to delete checklist.");
    } finally {
      setDeletingChecklistId(null);
    }
  };

  // Create a checkitem
  const handleCreateCheckitem = async (checklistId) => {
    const name = checkitemInputs[checklistId]?.trim();

    if (!name) return;

    setCreatingItemId(checklistId);

    try {
      const newItem = await createCheckitem(checklistId, name);

      setChecklists((prev) =>
        prev.map((checklist) =>
          checklist.id === checklistId
            ? {
                ...checklist,
                checkItems: [...(checklist.checkItems || []), newItem],
              }
            : checklist,
        ),
      );

      setCheckitemInputs((prev) => ({
        ...prev,
        [checklistId]: "",
      }));

      message.success("Item created!");
    } catch (error) {
      console.error(error);
      message.error("Unable to create item.");
    } finally {
      setCreatingItemId(null);
    }
  };

  // Delete a checkitem
  const handleDeleteCheckitem = async (checklistId, checkitemId) => {
    setDeletingCheckitemId(checkitemId);

    try {
      await deleteCheckitem(checklistId, checkitemId);

      setChecklists((prev) =>
        prev.map((checklist) =>
          checklist.id === checklistId
            ? {
                ...checklist,
                checkItems: checklist.checkItems.filter(
                  (item) => item.id !== checkitemId,
                ),
              }
            : checklist,
        ),
      );

      message.success("Item deleted!");
    } catch (error) {
      console.error(error);
      message.error("Unable to delete item.");
    } finally {
      setDeletingCheckitemId(null);
    }
  };

  // Check or uncheck a checkitem
  const handleToggleCheckitem = async (checklistId, item, checked) => {
    setUpdatingCheckitemId(item.id);

    const newState = checked ? "complete" : "incomplete";

    try {
      await updateCheckitemState(card.id, checklistId, item.id, newState);

      setChecklists((prev) =>
        prev.map((checklist) =>
          checklist.id === checklistId
            ? {
                ...checklist,
                checkItems: checklist.checkItems.map((checkitem) =>
                  checkitem.id === item.id
                    ? { ...checkitem, state: newState }
                    : checkitem,
                ),
              }
            : checklist,
        ),
      );
    } catch (error) {
      console.error(error);
      message.error("Unable to update item.");
    } finally {
      setUpdatingCheckitemId(null);
    }
  };

  return (
    <Modal
      title={card?.name}
      open={Boolean(card)}
      onCancel={onClose}
      footer={null}
      width={600}
      destroyOnHidden
    >
      <Title level={5}>Checklists</Title>

      <Space.Compact style={{ width: "100%", marginBottom: 20 }}>
        <Input
          placeholder="Enter checklist name"
          value={checklistName}
          onChange={(e) => setChecklistName(e.target.value)}
          onPressEnter={handleCreate}
          disabled={creating}
        />

        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleCreate}
          loading={creating}
        >
          Add
        </Button>
      </Space.Compact>

      {loading && <Spin />}

      {error && <Alert type="error" message={error} showIcon />}

      {!loading && !error && checklists.length === 0 && (
        <Empty description="No checklists yet" />
      )}

      {!loading &&
        !error &&
        checklists.map((checklist) => (
          <div
            key={checklist.id}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: 8,
              padding: 16,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <Text strong>{checklist.name}</Text>

              <Popconfirm
                title="Delete this checklist?"
                onConfirm={() => handleDeleteChecklist(checklist.id)}
                okButtonProps={{ danger: true }}
              >
                <Button
                  danger
                  type="text"
                  size="small"
                  icon={<DeleteOutlined />}
                  loading={deletingChecklistId === checklist.id}
                />
              </Popconfirm>
            </div>

            {/* Display checkitems */}
            {(checklist.checkItems || []).map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                  marginBottom: 10,
                }}
              >
                <Checkbox
                  checked={item.state === "complete"}
                  disabled={updatingCheckitemId === item.id}
                  onChange={(e) =>
                    handleToggleCheckitem(checklist.id, item, e.target.checked)
                  }
                >
                  {item.name}
                </Checkbox>

                <Popconfirm
                  title="Delete this item?"
                  onConfirm={() => handleDeleteCheckitem(checklist.id, item.id)}
                  okButtonProps={{ danger: true }}
                >
                  <Button
                    danger
                    type="text"
                    size="small"
                    icon={<DeleteOutlined />}
                    loading={deletingCheckitemId === item.id}
                  />
                </Popconfirm>
              </div>
            ))}

            {/* Add a checkitem */}
            <Space.Compact style={{ width: "100%", marginTop: 8 }}>
              <Input
                placeholder="Add an item..."
                value={checkitemInputs[checklist.id] || ""}
                onChange={(e) =>
                  setCheckitemInputs((prev) => ({
                    ...prev,
                    [checklist.id]: e.target.value,
                  }))
                }
                onPressEnter={() => handleCreateCheckitem(checklist.id)}
                disabled={creatingItemId === checklist.id}
              />

              <Button
                icon={<PlusOutlined />}
                onClick={() => handleCreateCheckitem(checklist.id)}
                loading={creatingItemId === checklist.id}
              >
                Add
              </Button>
            </Space.Compact>
          </div>
        ))}
    </Modal>
  );
}

export default CardDetailsModal;

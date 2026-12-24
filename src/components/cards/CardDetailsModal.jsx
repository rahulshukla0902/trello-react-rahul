import { useEffect, useState } from "react";
import {
  Modal,
  Typography,
  Spin,
  Empty,
  Alert,
  Input,
  Button,
  Popconfirm,
  Space,
  message,
  Checkbox,
} from "antd";

import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";

import { useDispatch, useSelector } from "react-redux";
import {
  addCheckitem,
  addChecklist,
  clearCardDetails,
  fetchChecklists,
  removeCheckitem,
  removeChecklist,
  updateCheckitem,
} from "../../redux/slices/cardDetailsSlice";

const { Title, Text } = Typography;

function CardDetailsModal({ card, onClose }) {
  const dispatch = useDispatch();

  const {
    checklists,
    loading,
    error,
    creating,
    deletingChecklistId,
    creatingItemId,
    deletingCheckitemId,
    updatingCheckitemId,
  } = useSelector((state) => state.cardDetails);

  const [checklistName, setChecklistName] = useState("");
  const [checkitemInputs, setCheckitemInputs] = useState({});

  useEffect(() => {
    if (!card?.id) {
      dispatch(clearCardDetails());
      return;
    }

    dispatch(clearCardDetails());
    dispatch(fetchChecklists(card.id));

    setChecklistName("");
    setCheckitemInputs({});

    return () => {
      dispatch(clearCardDetails());
    };
  }, [card?.id, dispatch]);

  const handleCreate = async () => {
    const trimmedName = checklistName.trim();

    if (!trimmedName) return;

    try {
      await dispatch(
        addChecklist({
          cardId: card.id,
          name: trimmedName,
        }),
      ).unwrap();

      setChecklistName("");

      message.success("Checklist created!");
    } catch (error) {
      message.error("Unable to create checklist.");
    }
  };

  const handleDeleteChecklist = async (checklistId) => {
    try {
      await dispatch(
        removeChecklist({
          cardId: card.id,
          checklistId,
        }),
      ).unwrap();

      message.success("Checklist deleted!");
    } catch (error) {
      message.error("Unable to delete checklist.");
    }
  };

  const handleCreateCheckitem = async (checklistId) => {
    const name = checkitemInputs[checklistId]?.trim();

    if (!name) return;

    try {
      await dispatch(
        addCheckitem({
          checklistId,
          name,
        }),
      ).unwrap();

      setCheckitemInputs((prev) => ({
        ...prev,
        [checklistId]: "",
      }));

      message.success("Item created!");
    } catch (error) {
      message.error("Unable to create item.");
    }
  };

  const handleDeleteCheckitem = async (checklistId, checkitemId) => {
    try {
      await dispatch(
        removeCheckitem({
          checklistId,
          checkitemId,
        }),
      ).unwrap();

      message.success("Item deleted!");
    } catch (error) {
      message.error("Unable to delete item.");
    }
  };

  const handleToggleCheckitem = async (checklistId, item, checked) => {
    const newState = checked ? "complete" : "incomplete";

    try {
      await dispatch(
        updateCheckitem({
          cardId: card.id,
          checklistId,
          checkitemId: item.id,
          state: newState,
        }),
      ).unwrap();
    } catch (error) {
      message.error("Unable to update item.");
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

      {error && <Alert type="error" title={error} showIcon />}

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

import { useState } from "react";
import { Modal, Form, Input } from "antd";

function CreateBoardModal({ open, onCancel, onCreate, loading }) {
  const [form] = Form.useForm();

  const handleSubmit = async (values) => {
    const success = await onCreate(values);

    if (success) {
      form.resetFields();
      onCancel();
    }
  };

  return (
    <Modal
      title="Create a new board"
      open={open}
      onCancel={onCancel}
      onOk={() => form.submit()}
      okText="Create Board"
      confirmLoading={loading}
      destroyOnHidden
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item
          label="Board Name"
          name="name"
          rules={[
            {
              required: true,
              message: "Please enter a board name",
            },
            {
              whitespace: true,
              message: "Board name cannot be empty",
            },
          ]}
        >
          <Input placeholder="Enter board name" />
        </Form.Item>

        <Form.Item label="Description" name="desc">
          <Input.TextArea
            rows={3}
            placeholder="Enter board description (optional)"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default CreateBoardModal;

import React from 'react';
import { Form, Input, Button } from 'antd';

function UserForm({ onAddUser }) {
  const [form] = Form.useForm();

  const handleFinish = (values) => {
    onAddUser(values);
    form.resetFields();
  };

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish}>
      <Form.Item
        label="Name"
        name="name"
        rules={[{ required: true, message: "Please enter a name" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Username"
        name="username"
        rules={[{ required: true, message: "Please enter a username" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Email"
        name="email"
        rules={[{ required: true, type: "email", message: "Enter valid email" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item label="Phone" name="phone">
        <Input />
      </Form.Item>

      <Form.Item label="Website" name="website">
        <Input />
      </Form.Item>

      <Form.Item label="Company" name={["company", "name"]}>
        <Input />
      </Form.Item>

      <Form.Item label="City" name={["address", "city"]}>
        <Input />
      </Form.Item>

      <Form.Item label="Street" name={["address", "street"]}>
        <Input />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          Add User
        </Button>
      </Form.Item>
    </Form>
  );
}

export default UserForm;

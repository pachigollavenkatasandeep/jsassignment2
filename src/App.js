import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Layout, Row, Col, Button, Modal, Spin } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import UserCard from './components/UserCard';
import UserForm from './components/UserForm';
import './Spinner.css';

const { Header, Content } = Layout;

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);

  // Fetch users from API
  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching users:", err);
        setLoading(false);
      });
  }, []);

  // Add new user
  const addUser = (newUser) => {
    setUsers([...users, { ...newUser, id: users.length + 1 }]);
    setIsModalVisible(false);
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ color: "white", fontSize: "20px" }}>
        Assignment 2 - Advanced User Profiles
      </Header>

      <Content style={{ padding: "20px" }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsModalVisible(true)}
          style={{ marginBottom: "20px" }}
        >
          Add User
        </Button>

        {loading ? (
          <div className="spinner">
            <Spin size="large" />
          </div>
        ) : (
          <Row gutter={[16, 16]}>
            {users.map(user => (
              <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
                <UserCard user={user} />
              </Col>
            ))}
          </Row>
        )}

        {/* Modal with Form */}
        <Modal
          title="Add New User"
          open={isModalVisible}  // ✅ AntD v5 uses "open"
          onCancel={() => setIsModalVisible(false)}
          footer={null}
        >
          <UserForm onAddUser={addUser} />
        </Modal>
      </Content>
    </Layout>
  );
}

export default App;

import React from 'react';
import { Card, Avatar } from 'antd';

function UserCard({ user }) {
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

  return (
    <Card
      hoverable
      style={{ textAlign: "center", minHeight: "350px" }}
      cover={<Avatar src={avatarUrl} size={80} style={{ margin: "20px auto" }} />}
    >
      <h3>{user.name}</h3>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>
      <p><strong>Company:</strong> {user.company?.name}</p>
      <p><strong>Address:</strong> {user.address?.city}, {user.address?.street}</p>
    </Card>
  );
}

export default UserCard;

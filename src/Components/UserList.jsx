import axios from "axios";
import React, { Fragment, useEffect } from "react";
import UserCard from "./UserCard";

const UserList = ({ userList, setUserList }) => {
  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );
    setUserList(response.data);
  };
  if (userList.length === 0) {
    return <div>User not found</div>;
  }
  return (
    <div>
      {userList.map((user, index) => {
        return (
          <Fragment key={index}>
            <UserCard user={user} />
          </Fragment>
        );
      })}
    </div>
  );
};

export default UserList;

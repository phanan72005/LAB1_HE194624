
import { useState } from "react";
import friendsData from "../datas/friends";
import FriendItem from "./FriendIterm";

function FriendsList() {
  const [friends, setFriends] = useState(friendsData);

  const handleToggleFollow = (id) => {
    setFriends(
      friends.map((friend) =>
        friend.id === id
          ? { ...friend, isFollowing: !friend.isFollowing }
          : friend
      )
    );
  };

  return (
    <div className="friends-section">
      <h2>Friends List</h2>

      {friends.map((friend) => (
        <FriendItem
          key={friend.id}
          friend={friend}
          onToggleFollow={handleToggleFollow}
        />
      ))}
    </div>
  );
}

export default FriendsList;

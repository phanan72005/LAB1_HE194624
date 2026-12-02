
function FriendItem({ friend, onToggleFollow }) {
  return (
    <div className="friend-item">
      <div>
        <h4>{friend.name}</h4>
        <p>Age: {friend.age}</p>
        <p>Address: {friend.address}</p>
      </div>

      <button onClick={() => onToggleFollow(friend.id)}>
        {friend.isFollowing ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
}

export default FriendItem;


function StudentProfile({ student }) {
  return (
    <div className="student-card">
      <div className="profile-header">
        <img
          src={student.avatar}
          alt="Student Avatar"
          className="student-avatar"
        />

        <div>
          <h2>{student.fullName}</h2>
          <span className={student.isOnline ? "online" : "offline"}>
            {student.isOnline ? "Online" : "Offline"}
          </span>
        </div>
      </div>

      <div className="student-info">
        <div>
          <strong>Student ID:</strong> {student.studentId}
        </div>

        <div>
          <strong>Class:</strong> {student.className}
        </div>

        <div>
          <strong>Subject:</strong> {student.subject}
        </div>

        <div>
          <strong>Hobbies:</strong>

          <div className="hobby-list">
            {student.hobbies.map((hobby, index) => (
              <span key={index} className="hobby">
                {hobby}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentProfile;

export default function UserCard({ user }) {
  return (
    <div className="card">
      <strong>{user.name}</strong>
      <p>{user.email}</p>
      <p>{user.role}</p>
    </div>
  );
}

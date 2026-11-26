import Link from "next/link";

const Users = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">User List</h1>
      <div className="space-y-2">
        {users.map((user: { id: number; name: string }) => (
          <Link
            key={user.id}
            href={`/users/${user.id}`}
            className="block p-2 border rounded hover:bg-gray-500 transition-colors"
          >
            <h3 className="font-semibold">{user.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Users;

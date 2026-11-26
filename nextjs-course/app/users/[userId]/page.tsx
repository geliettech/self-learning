import { notFound } from "next/navigation";
import Link from "next/link";

const fetchUser = async (userId: string) => {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`
  );
  if (!res.ok) {
    return null;
  }
  const user = await res.json();
  return user;
};

const UserPage = async ({
  params,
}: {
  params: Promise<{ userId: string }>;
}) => {

  const { userId } = await params;
  const user = await fetchUser(userId);

  if(!user){
    notFound()
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Link
        href="/users"
        className="inline-block mb-4 text-blue-600 hover:underline"
      >
        ← Back to Users
      </Link>
      <h1 className="text-2xl font-bold mb-4">{user.name}</h1>
      <p className="mb-2">
        <strong className="text-gray-700">Email:</strong>{" "}
        {user.email}
      </p>
      <p className="mb-2">
        <strong className="text-gray-700">Phone:</strong>{" "}
        {user.phone}
      </p>
      <p className="mb-2">
        <strong className="text-gray-700">Website:</strong>{" "}
        <a
          href={`https://${user.website}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          {user.website}
        </a>
      </p>
      <p className="mb-2">
        <strong className="text-gray-700">Company:</strong>{" "}
        {user.company.name}
      </p>
      <p className="mb-2">
        <strong className="text-gray-700">Address:</strong>{" "}
        {user.address.street}
      </p>
      <Link
        href={`/users/friends`}
        className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition-colors"
      >
        View {user.name} Friends
      </Link>
    </div>
  );
};

export default UserPage;

"use client";
import { useFriends } from "@/hooks/useFriends";

const Friends = () => {
  const { data, error, loading, sendRequest } = useFriends();

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">🎉 Meet the Friends</h1>
      {error && (
        <div className="mb-4 p-3 rounded bg-red-100 text-red-800 border border-red-300">
          {error}
        </div>
      )}
      {data && (
        <div className="mb-4 p-3 rounded bg-blue-500 border border-blue-200">
          <p className="mb-1"><strong>name:</strong> {data.name}</p>
          <p><strong>id:</strong> #{data.id}</p>
        </div>
      )}
      <button
        onClick={() => sendRequest("Joy")}
        disabled={loading}
        className="inline-block px-4 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition-colors"
      >
        View
      </button>
    </div>
  );
};

export default Friends;

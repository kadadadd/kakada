import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function UserDialog({ data }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const user = data?.find(i => i.id === parseInt(id));

    // Optional: Close on ESC key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                navigate("/users");
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [navigate]);

    if (!data || !user) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                <div className="bg-white p-6 rounded-lg shadow">
                    <p className="text-center text-gray-700">User not found</p>
                    <button
                        onClick={() => navigate("/users")}
                        className="mt-4 block mx-auto bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
                    >
                        Close
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg relative">
                {/* Close Button */}
                <button
                    onClick={() => navigate("/users")}
                    className="absolute top-3 right-3 p-2 rounded-full hover:bg-gray-100"
                    aria-label="Close dialog"
                >
                    &times;
                </button>

                {/* User Info */}
                <div className="flex flex-col items-center text-center">
                    {user.image ? (
                        <div className="h-20 w-20 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
                            <img
                                src={user.image}
                                alt={user.name}
                                className="object-contain h-full transform scale-125"
                            />
                        </div>
                    ) : (
                        <div className="h-20 w-20 rounded-full bg-gray-100 flex items-center justify-center text-2xl font-semibold text-gray-700">
                            {user.name?.[0]}
                        </div>
                    )}

                    <h2 className="mt-4 text-lg font-bold text-gray-900">{user.name}</h2>
                    <p className="text-sm text-gray-500">Gender: {user.gender}</p>
                    {user.age && (
                        <p className="text-sm text-gray-500">Age: {user.age}</p>
                    )}

                    {/* Actions */}
                    <div className="mt-6 flex gap-2">
                        <button
                            onClick={() => alert("Saved!")}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                        >
                            Save
                        </button>
                        <button
                            onClick={() => alert("Deleted!")}
                            className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UserDialog;

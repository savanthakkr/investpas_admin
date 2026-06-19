import { useState } from "react";
import axios from "axios";

export default function SendNotification() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !description) {
      setMessage("❌ Title and description required");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const res = await axios.post(
        "http://localhost:3000/notification/send",
        { title, description, image: imageUrl || null },
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.data?.status === 1) {
        setMessage("✅ Notification sent successfully");
        setTitle("");
        setDescription("");
        setImageUrl("");
      } else {
        setMessage("❌ Failed to send notification");
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Server error while sending notification");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Send Admin Notification</h2>

      <form onSubmit={handleSend} className="space-y-4 bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
        {/* Title */}
        <div>
          <label className="text-sm font-medium">Title</label>
          <input
            className="w-full mt-1 p-2 border rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter title"
          />
        </div>

        {/* Description */}
        <div>
          <label className="text-sm font-medium">Description</label>
          <textarea
            className="w-full mt-1 p-2 border rounded"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter description"
            rows={4}
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="text-sm font-medium">Image URL (optional)</label>
          <input
            className="w-full mt-1 p-2 border rounded"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading || !title || !description}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Notification"}
        </button>

        {/* Message */}
        {message && <p className="text-sm mt-2 text-center">{message}</p>}
      </form>
    </div>
  );
}

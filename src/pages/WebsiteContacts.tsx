import { useEffect, useState } from "react";
import { getWebsiteContacts } from "../services/admin.service";
import SearchBar from "../components/SearchBar";
import { useSearch } from "../hooks/useSearch";

export default function WebsiteContacts() {
  const [contacts, setContacts] = useState<any[]>([]);

  const { query, setQuery, filteredData: filteredContacts } = useSearch(
    contacts,
    ["first_name", "last_name", "email", "phone_number"]
  );

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const data = await getWebsiteContacts();
    setContacts(data);
  };

  return (
    <div className="p-6">
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search contacts (name, email, phone)..."
      />

      <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white/90">Website Contacts</h2>

      <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Email</th>
              <th className="p-2 text-left">Phone</th>
              <th className="p-2 text-left">WhatsApp</th>
              <th className="p-2 text-left">Count</th>
              <th className="p-2 text-left">Last Contact</th>
            </tr>
          </thead>

          <tbody>
            {filteredContacts.map((c) => (
              <tr key={c.id} className="border-t dark:border-gray-700">
                <td className="p-2">
                  {c.first_name} {c.last_name}
                </td>
                <td className="p-2 text-blue-600">{c.email}</td>
                <td className="p-2">{c.phone_number}</td>
                <td className="p-2">{c.whatsapp_number}</td>
                <td className="p-2">{c.contact_count}</td>
                <td className="p-2 text-gray-500">
                  {c.last_contacted_at || "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import { useQuery } from "@tanstack/react-query";
import api  from "../api";

export default function AdminPanel() {
  const { data = [] } = useQuery({
    queryKey: ["states"],
    queryFn: async () => {
      const res = await api.get("/states");
      return res.data.data;
    },
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      <div className="mt-4 p-4 bg-white shadow rounded">
        <h2>Total States</h2>
        <p className="text-3xl">{data.length}</p>
      </div>
    </div>
  );
}
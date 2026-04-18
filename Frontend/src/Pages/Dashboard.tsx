import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

export default function Dashboard() {
  const data = [
    { name: "Mon", users: 100 },
    { name: "Tue", users: 200 },
    { name: "Wed", users: 150 },
  ];

  return (
    <div>
      <h2>Dashboard</h2>

      <LineChart width={400} height={250} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="users" stroke="#007bff" />
      </LineChart>
    </div>
  );
}
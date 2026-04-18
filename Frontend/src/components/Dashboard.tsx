import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

export default function Dashboard() {
  const data = [
    { day: "Mon", requests: 100 },
    { day: "Tue", requests: 200 },
    { day: "Wed", requests: 150 },
  ];

  return (
    <div>
      <LineChart width={700} height={250} data={data}>
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="requests" stroke="#1976d2" />
      </LineChart>
    </div>
  );
}
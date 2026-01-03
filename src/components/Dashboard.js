import React from 'react';
import './Dashboard.css';
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';

const data = [
  { name: 'Jan', inventory: 4000, shipments: 2400 },
  { name: 'Feb', inventory: 3000, shipments: 1398 },
  { name: 'Mar', inventory: 2000, shipments: 9800 },
  { name: 'Apr', inventory: 2780, shipments: 3908 },
  { name: 'May', inventory: 1890, shipments: 4800 },
  { name: 'Jun', inventory: 2390, shipments: 3800 },
  { name: 'Jul', inventory: 3490, shipments: 4300 },
];

function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>
      <div className="chart">
        <LineChart width={600} height={300} data={data}>
          <Line type="monotone" dataKey="inventory" stroke="#8884d8" />
          <Line type="monotone" dataKey="shipments" stroke="#82ca9d" />
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
        </LineChart>
      </div>
    </div>
  );
}

export default Dashboard;

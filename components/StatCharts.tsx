import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';

const abuseData = [
  { name: 'نظر انداز کرنا', value: 45, color: '#6CA6D9' }, // Soft Blue
  { name: 'زبانی بدسلوکی', value: 30, color: '#E74C3C' },
  { name: 'مالی استحصال', value: 15, color: '#F1C40F' },
  { name: 'جسمانی تشدد', value: 10, color: '#2C3E50' },
];

const healthData = [
  { name: 'جوڑوں کا درد', value: 60 },
  { name: 'شوگر/بی پی', value: 75 },
  { name: 'ڈپریشن', value: 40 },
  { name: 'نظر کی کمزوری', value: 55 },
];

export const AbuseChart = () => {
  return (
    <div className="h-64 w-full bg-white p-4 rounded-xl shadow-md">
      <h3 className="text-center font-bold mb-4 text-deepNavy">بدسلوکی کی اقسام (فیصد)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={abuseData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {abuseData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip contentStyle={{fontFamily: 'Noto Nastaliq Urdu'}} />
          <Legend layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{fontFamily: 'Noto Nastaliq Urdu'}}/>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export const HealthChart = () => {
  return (
    <div className="h-64 w-full bg-white p-4 rounded-xl shadow-md">
      <h3 className="text-center font-bold mb-4 text-deepNavy">عام صحت کے مسائل</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={healthData} layout="vertical">
          <XAxis type="number" hide />
          <YAxis dataKey="name" type="category" width={100} tick={{fontFamily: 'Noto Nastaliq Urdu', fill: '#2C3E50'}} />
          <Tooltip cursor={{fill: 'transparent'}} contentStyle={{direction: 'rtl', fontFamily: 'Noto Nastaliq Urdu'}} />
          <Bar dataKey="value" fill="#6CA6D9" radius={[0, 10, 10, 0]} barSize={20} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
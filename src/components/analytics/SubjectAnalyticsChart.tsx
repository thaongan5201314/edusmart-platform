'use client';

import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export interface SubjectChartDatum {
  name: string;
  diemTB: number;
  tiendo: number;
}

export default function SubjectAnalyticsChart({ data }: { data: SubjectChartDatum[] }) {
  return (
    <div className="w-full h-[290px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E7E2D8" />
          <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#58656E' }} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#58656E' }} />
          <Tooltip />
          <Bar dataKey="diemTB" name="Điểm TB" fill="#2B788B" radius={[8, 8, 0, 0]} />
          <Bar dataKey="tiendo" name="Tiến độ bài học (%)" fill="#639B6D" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

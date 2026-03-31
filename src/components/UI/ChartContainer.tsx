import React, { type ReactNode } from 'react';

interface ChartContainerProps {
  title: string;
  children: ReactNode;
}

const ChartContainer: React.FC<ChartContainerProps> = ({ title, children }) => {
  return (
    <div
      style={{
        width: '700px',
        padding: '20px',
        borderRadius: '20px',
        border: '3px solid rgba(75, 192, 192, 1)',
        background: 'white',
        margin: '20px auto',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '10px',
          backgroundColor: '#1A1A1A',
          color: 'rgba(75, 192, 192, 1)',
          textAlign: 'center',
          marginBottom: '20px',
          borderRadius: '5px',
        }}
      >
        <h2>{title}</h2>
      </div>

      {/* Chart content */}
      {children}
    </div>
  );
};

export default ChartContainer;

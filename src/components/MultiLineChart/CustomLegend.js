import React from 'react';

const CustomLegend = ({ config }) => (
  <div className="flex flex-col items-start space-y-3 ml-8">
    {config.series.map((series, index) => (
      <div key={series.key} className="flex items-center space-x-3">
        {/* Line indicator */}
        <div className="flex items-center">
          <div
            className="w-6 h-0.5"
            style={{
              backgroundColor: series.color,
              opacity: series.highlighted ? 1 : 0.3,
            }}
          />
          <div
            className="w-2 h-2 rounded-full -ml-1"
            style={{
              backgroundColor: series.color,
              opacity: series.highlighted ? 1 : 0.3,
            }}
          />
        </div>
        <span
          className="text-sm"
          style={{
            color: '#6b7280',
            fontWeight: series.highlighted ? '600' : '400',
          }}
        >
          {series.displayName || series.key}
        </span>
      </div>
    ))}
  </div>
);

export default CustomLegend;

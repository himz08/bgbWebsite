import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer,
} from 'recharts';
import CustomLegend from './CustomLegend';

// Main Chart Component
const ConfigurableMultiLineChart = ({ data, config }) => {
  // Default configuration
  const defaultConfig = {
    title: 'Chart Title',
    xAxisLabel: 'Time Period',
    yAxisLabel: 'Value',
    showHorizontalGrid: true,
    series: [],
    chartHeight: 350,
    backgroundColor: '#ffffff',
    gridColor: '#f8fafc',
    textColor: '#374151',
    ...config,
  };

  return (
    <div
      className="p-8 border border-gray-200 rounded-3xl bg-white"
      style={{ backgroundColor: defaultConfig.backgroundColor }}
    >
      {/* Chart Title */}
      <h2 className="text-xl font-semibold text-gray-800 mb-8">
        {defaultConfig.title}
      </h2>

      {/* Chart Container */}
      <div className="flex">
        {/* Y-axis Label (Rotated) */}
        <div className="flex items-center mr-4">
          <div
            className="text-sm text-gray-600 whitespace-nowrap"
            style={{
              transform: 'rotate(-90deg)',
              transformOrigin: 'center',
              minWidth: 'fit-content',
            }}
          >
            {defaultConfig.yAxisLabel}
          </div>
        </div>

        {/* Chart Area */}
        <div className="flex-1 flex">
          <div className="flex-1">
            <ResponsiveContainer width="100%" height={defaultConfig.chartHeight}>
              <LineChart
                data={data}
                margin={{
                  top: 20, right: 0, left: 0, bottom: 40,
                }}
              >
                {/* Horizontal Grid Lines Only */}
                <CartesianGrid
                  strokeDasharray="none"
                  stroke={defaultConfig.gridColor}
                  horizontal
                  vertical={false}
                />

                {/* X Axis - No tick labels, just the axis line */}
                <XAxis
                  dataKey="timeLabel"
                  axisLine={false}
                  tickLine={false}
                  tick={false}
                  height={40}
                />

                {/* Y Axis */}
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: '12px',
                    fill: '#9ca3af',
                    textAnchor: 'end',
                  }}
                  width={50}
                  domain={['dataMin - 0.05', 'dataMax + 0.05']}
                />

                {/* Lines */}
                {defaultConfig.series.map((series, index) => (
                  <Line
                    key={series.key}
                    type="monotone"
                    dataKey={series.key}
                    stroke={series.color}
                    strokeWidth={series.highlighted ? 3 : 2}
                    strokeOpacity={series.highlighted ? 1 : 0.3}
                    dot={{
                      fill: series.color,
                      r: 4,
                      stroke: series.color,
                      strokeWidth: 0,
                      fillOpacity: series.highlighted ? 1 : 0.3,
                    }}
                    activeDot={false}
                    connectNulls={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>

            {/* X-axis Label */}
            <div className="text-center text-sm text-gray-600 -mt-6">
              {defaultConfig.xAxisLabel}
            </div>
          </div>

          {/* Custom Legend */}
          <CustomLegend config={defaultConfig} />
        </div>
      </div>
    </div>
  );
};

// Demo Component with Sample Data matching your images
const ChartDemo = () => {
  // Sample data for Productivity Chart
  const productivityData = [
    {
      timeLabel: 'Q1', Healthcare: 2.1, Other: 2.0, Technology: 2.0, Financials: 1.82,
    },
    {
      timeLabel: 'Q2', Healthcare: 2.2, Other: 2.1, Technology: 2.0, Financials: 1.84,
    },
    {
      timeLabel: 'Q3', Healthcare: 2.3, Other: 2.2, Technology: 1.98, Financials: 1.85,
    },
    {
      timeLabel: 'Q4', Healthcare: 2.4, Other: 2.25, Technology: 2.2, Financials: 2.05,
    },
  ];

  // Configuration for Productivity Chart
  const productivityConfig = {
    title: 'Productivity Trend (BCE/Day) by Sector',
    xAxisLabel: 'Quarter',
    yAxisLabel: 'Productivity (BCE/day)',
    chartHeight: 320,
    series: [
      {
        key: 'Healthcare',
        displayName: 'Healthcare',
        color: '#d1d5db',
        highlighted: false,
      },
      {
        key: 'Other',
        displayName: 'Other',
        color: '#d1d5db',
        highlighted: false,
      },
      {
        key: 'Technology',
        displayName: 'Technology',
        color: '#fca5a5',
        highlighted: false,
      },
      {
        key: 'Financials',
        displayName: 'Financials',
        color: '#f59e0b',
        highlighted: true,
      },
    ],
  };

  // Sample data for Commit Frequency Chart
  const commitData = [
    {
      timeLabel: 'Q1', Healthcare: 2.88, Other: 3.0, Technology: 2.87, Financials: 2.91,
    },
    {
      timeLabel: 'Q2', Healthcare: 2.86, Other: 2.98, Technology: 2.85, Financials: 3.0,
    },
    {
      timeLabel: 'Q3', Healthcare: 2.84, Other: 2.95, Technology: 2.83, Financials: 2.88,
    },
    {
      timeLabel: 'Q4', Healthcare: 2.82, Other: 2.92, Technology: 2.81, Financials: 2.67,
    },
  ];

  // Configuration for Commit Frequency Chart
  const commitConfig = {
    title: 'Commit Frequency Trend by Sector',
    xAxisLabel: 'Quarter',
    yAxisLabel: 'Inter-Commit Day (Days)',
    chartHeight: 320,
    series: [
      {
        key: 'Healthcare',
        displayName: 'Healthcare',
        color: '#d1d5db',
        highlighted: false,
      },
      {
        key: 'Other',
        displayName: 'Other',
        color: '#d1d5db',
        highlighted: false,
      },
      {
        key: 'Technology',
        displayName: 'Technology',
        color: '#fca5a5',
        highlighted: false,
      },
      {
        key: 'Financials',
        displayName: 'Financials',
        color: '#059669',
        highlighted: true,
      },
    ],
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen space-y-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-12">
          Clean Multi-Line Charts
        </h1>

        {/* Chart 1: Productivity Trend */}
        <ConfigurableMultiLineChart
          data={productivityData}
          config={productivityConfig}
        />

        {/* Chart 2: Commit Frequency Trend */}
        <ConfigurableMultiLineChart
          data={commitData}
          config={commitConfig}
        />

        {/* Usage Example */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 mt-12">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Usage Example
          </h3>
          <pre className="text-sm text-gray-600 overflow-x-auto bg-gray-50 p-4 rounded">
            {`const config = {
  title: "Your Chart Title",
  xAxisLabel: "Quarter", 
  yAxisLabel: "Your Y Axis Label",
  series: [
    {
      key: 'dataKey1',
      displayName: 'Series 1', 
      color: '#d1d5db',     // Light gray for non-highlighted
      highlighted: false
    },
    {
      key: 'dataKey2',
      displayName: 'Series 2', 
      color: '#f59e0b',     // Bright color for highlighted
      highlighted: true     // Only one should be true
    }
  ]
};

<ConfigurableMultiLineChart data={yourData} config={config} />`}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default ChartDemo;

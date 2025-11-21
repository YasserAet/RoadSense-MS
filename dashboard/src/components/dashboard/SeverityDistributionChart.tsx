import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

interface SeverityDistributionChartProps {
  data: {
    low: number
    medium: number
    high: number
    critical: number
  }
}

export default function SeverityDistributionChart({ data }: SeverityDistributionChartProps) {
  const chartData = {
    labels: ['Low', 'Medium', 'High', 'Critical'],
    datasets: [
      {
        data: [data.low, data.medium, data.high, data.critical],
        backgroundColor: [
          'rgba(76, 175, 80, 0.6)',
          'rgba(255, 152, 0, 0.6)',
          'rgba(255, 87, 34, 0.6)',
          'rgba(211, 47, 47, 0.6)',
        ],
        borderColor: [
          'rgba(76, 175, 80, 1)',
          'rgba(255, 152, 0, 1)',
          'rgba(255, 87, 34, 1)',
          'rgba(211, 47, 47, 1)',
        ],
        borderWidth: 1,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
  }

  return (
    <div style={{ height: '300px' }}>
      <Pie data={chartData} options={options} />
    </div>
  )
}

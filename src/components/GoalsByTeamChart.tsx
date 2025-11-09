import React from 'react'
import { Bar } from 'react-chartjs-2'
import { Chart, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js'

Chart.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

type Props = { data: Array<any> }

export default function GoalsByTeamChart({ data }: Props) {
  // data expected: array of { team_name, goals } or players; we accept grouped input
  const labels = data.map((d) => d.team_name || d.team)
  const values = data.map((d) => d.goals ?? d.count ?? d.value ?? 0)

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Goals',
        data: values,
        backgroundColor: 'rgba(54, 162, 235, 0.6)'
      }
    ]
  }

  return <Bar data={chartData} />
}

import type { ProjectMetric } from '../../types/portfolio'

interface MetricListProps {
  metrics: ProjectMetric[]
}

export const MetricList = ({ metrics }: MetricListProps) => {
  return (
    <dl className="metric-list">
      {metrics.map((metric) => (
        <div className="metric-item" key={metric.label}>
          <dt>{metric.label}</dt>
          <dd>{metric.value}</dd>
        </div>
      ))}
    </dl>
  )
}

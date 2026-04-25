import type { Outfit } from '@/models/types'

interface ScoreBreakdownProps {
  score: Outfit['score']
}

const getScoreColor = (score: number): string => {
  if (score >= 80) return '#34c759'  // ios-green
  if (score >= 60) return '#F59E0B'  // yellow
  return '#ff3b30'                    // ios-red
}

const ScoreBar = ({ label, value }: { label: string; value: number }) => (
  <div className="mb-3">
    <div className="flex justify-between text-sm mb-1">
      <span className="text-ios-label font-medium capitalize">{label}</span>
      <span className="font-bold" style={{ color: getScoreColor(value) }}>{value}</span>
    </div>
    <div className="w-full bg-ios-separator rounded-full h-2">
      <div
        className="h-2 rounded-full transition-all duration-300"
        style={{ width: `${value}%`, backgroundColor: getScoreColor(value) }}
      />
    </div>
  </div>
)

const ScoreBreakdown = ({ score }: ScoreBreakdownProps) => {
  const overallColor = getScoreColor(score.overall)

  return (
    <div className="bg-white rounded-ios p-4 shadow-sm">
      {/* Score general */}
      <div className="flex items-center justify-center mb-6">
        <div
          className="w-24 h-24 rounded-full flex flex-col items-center justify-center border-4"
          style={{ borderColor: overallColor }}
        >
          <span className="text-3xl font-bold" style={{ color: overallColor }}>{score.overall}</span>
          <span className="text-xs text-ios-secondary">/ 100</span>
        </div>
      </div>

      {/* Desglose */}
      <ScoreBar label="Color harmony" value={score.color} />
      <ScoreBar label="Style coherence" value={score.style} />
      <ScoreBar label="Trends" value={score.trends} />
      <ScoreBar label="Context" value={score.context} />
    </div>
  )
}

export default ScoreBreakdown

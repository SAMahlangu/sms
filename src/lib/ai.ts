// src/lib/ai.ts
/**
 * AI Utility Functions for Smart Residence Management
 * Includes room allocation recommendations, maintenance prediction, and occupancy analytics
 */

export interface RoomAllocationInput {
  studentId: string
  gender?: string
  yearOfStudy?: number
  preferences?: string[]
  availableRooms: Array<{
    id: string
    capacity: number
    currentOccupancy: number
    gender?: string
    floor?: number
  }>
}

export interface RoomRecommendation {
  roomId: string
  score: number
  reason: string
}

/**
 * AI-based room allocation algorithm
 * Considers gender, academic year, preferences, and occupancy optimization
 */
export function recommendRoomAllocation(input: RoomAllocationInput): RoomRecommendation[] {
  const recommendations: RoomRecommendation[] = []

  for (const room of input.availableRooms) {
    let score = 0

    // Gender preference matching (40%)
    if (input.gender && room.gender === input.gender) {
      score += 40
    } else if (!room.gender) {
      score += 20
    }

    // Occupancy optimization (30%)
    const occupancyRate = room.currentOccupancy / room.capacity
    if (occupancyRate < 0.5) {
      score += 30
    } else if (occupancyRate < 0.8) {
      score += 20
    } else {
      score += 10
    }

    // Academic year preference (20%)
    if (input.yearOfStudy && input.yearOfStudy <= 2) {
      score += 20 // Prefer higher floors for freshmen
    }

    // Preference matching (10%)
    if (input.preferences?.length) {
      score += 10
    }

    recommendations.push({
      roomId: room.id,
      score,
      reason: `Room is ${occupancyRate * 100}% occupied with ${room.capacity - room.currentOccupancy} available spots`,
    })
  }

  return recommendations.sort((a, b) => b.score - a.score).slice(0, 5)
}

export interface MaintenanceData {
  category: string
  priority: string
  completionTime: number // days
}

export interface MaintenancePrediction {
  category: string
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH'
  expectedIssuesPerMonth: number
  recommendation: string
}

/**
 * Predictive maintenance analysis
 * Analyzes patterns and predicts maintenance trends
 */
export function predictMaintenanceTrends(data: MaintenanceData[]): MaintenancePrediction[] {
  const categoryStats: Record<string, MaintenanceData[]> = {}

  // Group by category
  for (const item of data) {
    if (!categoryStats[item.category]) {
      categoryStats[item.category] = []
    }
    categoryStats[item.category].push(item)
  }

  const predictions: MaintenancePrediction[] = []

  for (const [category, items] of Object.entries(categoryStats)) {
    const avgCompletionTime = items.reduce((acc, item) => acc + item.completionTime, 0) / items.length
    const issuesPerMonth = items.length / 12 // Assuming yearly data

    let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW'
    if (issuesPerMonth > 5) riskLevel = 'HIGH'
    else if (issuesPerMonth > 2) riskLevel = 'MEDIUM'

    predictions.push({
      category,
      riskLevel,
      expectedIssuesPerMonth: Math.round(issuesPerMonth * 10) / 10,
      recommendation:
        riskLevel === 'HIGH'
          ? `Increase preventive maintenance for ${category} issues`
          : `Monitor ${category} issues regularly`,
    })
  }

  return predictions.sort((a, b) => {
    const riskOrder = { HIGH: 0, MEDIUM: 1, LOW: 2 }
    return riskOrder[a.riskLevel] - riskOrder[b.riskLevel]
  })
}

export interface OccupancyInput {
  totalRooms: number
  occupiedRooms: number
  historicalData?: Array<{
    date: Date
    occupiedRooms: number
  }>
}

export interface OccupancyPrediction {
  currentOccupancyRate: number
  predictedOccupancyRate: number
  riskOfOvercrowding: boolean
  recommendation: string
}

/**
 * Occupancy prediction and overcrowding detection
 */
export function predictOccupancy(input: OccupancyInput): OccupancyPrediction {
  const currentRate = input.occupiedRooms / input.totalRooms

  // Simple linear trend based on historical data
  let predictedRate = currentRate
  if (input.historicalData && input.historicalData.length > 1) {
    const trend = input.historicalData.slice(-2)
    const change = (trend[1].occupiedRooms - trend[0].occupiedRooms) / input.totalRooms
    predictedRate = currentRate + change
  }

  // Clamp between 0 and 1
  predictedRate = Math.max(0, Math.min(1, predictedRate))

  const riskOfOvercrowding = predictedRate > 0.9

  return {
    currentOccupancyRate: Math.round(currentRate * 100),
    predictedOccupancyRate: Math.round(predictedRate * 100),
    riskOfOvercrowding,
    recommendation: riskOfOvercrowding
      ? 'Take action to prevent overcrowding - consider expediting graduation or increasing capacity'
      : 'Current occupancy is healthy',
  }
}

'use server'

import { getPostHogOverview, getPostHogBreakdown, getPostHogChartData } from '../lib/posthog-api'

export async function fetchDashboardData() {
  try {
    const [overview, pageBreakdown, deviceBreakdown, countryBreakdown, chartData] = await Promise.all([
      getPostHogOverview(),
      getPostHogBreakdown('Page'),
      getPostHogBreakdown('DeviceType'),
      getPostHogBreakdown('country'),
      getPostHogChartData()
    ]);


    return {
      overview,
      pages: pageBreakdown.results,
      devices: deviceBreakdown.results,
      countries: countryBreakdown.results,
      chart: chartData,
      error: null
    };
  } catch (error) {
    console.error('Dashboard Data Fetch Error:', error);
    return {
      overview: null,
      pages: [],
      devices: [],
      countries: [],
      chart: [],
      error: 'Failed to fetch real-time analytics'
    };
  }
}
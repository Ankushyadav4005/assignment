import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  summary: [
    { title: 'Conversions ROAS', value: '$6,109.89', delta: '+27.42%', pct: '0.00%' },
    { title: 'Conversions ROAS', value: '$2,101', delta: '+2.91%', pct: '0.00%' },
    { title: 'Conversions ROAS', value: '$0.00', delta: '0%', pct: '0.00%' },
    { title: 'Conversions ROAS', value: '$0.00', delta: '0%', pct: '0.00%' },
  ],
  trends: [
    { date: 'Jul 1', spend: 1200 },
    { date: 'Jul 2', spend: 2800 },
    { date: 'Jul 3', spend: 4200 },
    { date: 'Jul 4', spend: 3600 },
    { date: 'Jul 5', spend: 3000 },
    { date: 'Jul 6', spend: 4200 },
  ],
  topList: [
    { campaign: 'Discovery (LOC)', country: 'India', spend: '$6,109.89', installs: 44, conv: '0.00%' },
    { campaign: 'Competitor (LOC)', country: 'India', spend: '$6,109.89', installs: 121, conv: '0.00%' },
    { campaign: 'Today tab (LOC)', country: 'India', spend: '$6,109.89', installs: 44, conv: '0.00%' },
    { campaign: 'Branding (LOC)', country: 'India', spend: '$6,109.89', installs: 44, conv: '0.00%' },
  ],
  biggestChanges: [
    { campaign: 'Discovery (LOC)', delta: 60 },
    { campaign: 'Competitor (LOC)', delta: 50 },
    { campaign: 'Today tab (LOC)', delta: 12 },
  ]
}

export const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {}
})

export default dashboardSlice.reducer

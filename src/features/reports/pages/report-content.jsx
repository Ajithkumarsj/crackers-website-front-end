import React from 'react'
import { ReportProvider } from '../contexts/report-context'
import ReportsPage from './report-page'

const ReportContent = () => {
  return (
    <ReportProvider>
        <ReportsPage />
    </ReportProvider>
  )
}

export default ReportContent
import * as React from 'react'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import Timeline from '@mui/lab/Timeline'
import TimelineItem from '@mui/lab/TimelineItem'
import TimelineSeparator from '@mui/lab/TimelineSeparator'
import TimelineConnector from '@mui/lab/TimelineConnector'
import TimelineContent from '@mui/lab/TimelineContent'
import TimelineDot from '@mui/lab/TimelineDot'
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent'

const accentColor = '#3bb1a7'
const educationColor = '#1f2752'

type TimelineEntry = {
  period: string
  title: string
  organization: string
  isEducation?: boolean
  isCurrent?: boolean
  points?: string[]
}

// Newest first
const experiences: TimelineEntry[] = [
  {
    period: 'Jul 2026 – Present',
    title: 'Front End Developer',
    organization: 'Indah Group – PT. Karis',
    isCurrent: true,
    points: [
      'Develop and maintain the Indah Mall e-commerce marketplace web app (buyer storefront and Seller Center) and the internal admin console, built with TanStack Start, React 19 and TypeScript.',
      'Turn backend API contracts (OpenAPI) into typed API modules and screens, and keep the web app consistent with the Indah Mall mobile app (Flutter).',
      'Create and fix GitHub issues, open pull requests, and report backend bugs and API gaps as issues with reproduction steps, then follow them until closed.',
      'Work daily with QA, backend developers and the PM: reproduce reported bugs on the dev environment, agree on API contracts, plan work in weekly sprints and report weekly progress.',
      'Use AI coding tools (Claude Code) to speed up development, debugging, unit tests, code review and documentation, while checking every change against the real API and the browser.'
    ]
  },
  {
    period: 'Jun 2023 – Apr 2026',
    title: 'Full Time Staff Programmer',
    organization: 'PT. Primus Indonesia – IT Service Company',
    points: [
      'Developed and maintained high-performance, scalable web applications using Next.js 13, Java JSP and APIs.',
      'Designed and implemented a handheld system application used in container terminals, optimizing daily operations and streamlining workflows.',
      'Built a real-time Progressive Web App (PWA) VMT (Vehicle Mounted Terminal) RTG crane application to manage container organization efficiently within port terminals.',
      'Created a VMT truck application that facilitates seamless container transport between trucks, RTG cranes, and quay cranes, integrating real-time tally confirmations.',
      'Supported and maintained the applications developed, regularly updating them based on client requirements.'
    ]
  },
  {
    period: 'Apr 2022 – May 2023',
    title: 'App Support',
    organization: 'PT. Primus Indonesia – Patimban International Car Terminal',
    points: [
      'Provided technical support for a car terminal operation system in a port environment, ensuring minimal downtime and smooth operations.',
      'Resolved software and hardware issues reported by users, utilizing remote desktop tools for efficient support.',
      'Collaborated with the development team to identify, document, and resolve system bugs and enhancements.'
    ]
  },
  {
    period: '2021',
    title: 'S1 Teknik Informatika – GPA 3.29',
    organization: 'Gunadarma University',
    isEducation: true
  }
]

export default function MyTimeline() {
  return (
    <Box sx={{ px: 5, pt: 8, pb: 4 }}>
      <Typography sx={{ mb: 4, fontSize: '1.8rem', fontWeight: 'bold' }}>Experience Timeline 💼</Typography>

      <Timeline sx={{ p: 0, m: 0 }}>
        {experiences.map((entry, index) => {
          const dotColor = entry.isEducation ? educationColor : accentColor
          const isLast = index === experiences.length - 1

          return (
            <TimelineItem key={`${entry.period}-${entry.title}`}>
              <TimelineOppositeContent
                sx={{
                  flex: 0.22,
                  pt: 2.5,
                  color: 'text.secondary',
                  fontFamily: 'monospace',
                  display: { xs: 'none', sm: 'block' }
                }}
              >
                {entry.period}
              </TimelineOppositeContent>

              <TimelineSeparator>
                <TimelineDot
                  variant={entry.isCurrent ? 'filled' : 'outlined'}
                  sx={{
                    borderColor: dotColor,
                    backgroundColor: entry.isCurrent ? dotColor : 'transparent',
                    boxShadow: entry.isCurrent ? `0 0 0 4px ${accentColor}33` : 'none'
                  }}
                />
                {!isLast && <TimelineConnector />}
              </TimelineSeparator>

              <TimelineContent sx={{ pb: isLast ? 0 : 6 }}>
                <Typography
                  sx={{
                    display: { xs: 'block', sm: 'none' },
                    color: 'text.secondary',
                    fontFamily: 'monospace',
                    fontSize: '0.85rem'
                  }}
                >
                  {entry.period}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                  <Typography sx={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{entry.title}</Typography>
                  {entry.isCurrent && (
                    <Chip
                      label='Current'
                      size='small'
                      sx={{ height: 22, color: 'white', backgroundColor: accentColor, fontWeight: 600 }}
                    />
                  )}
                </Box>

                <Typography sx={{ color: dotColor, fontWeight: 600, fontFamily: 'monospace' }}>
                  {entry.organization}
                </Typography>

                {entry.points && (
                  <Box component='ul' sx={{ mt: 2, mb: 0, pl: 5 }}>
                    {entry.points.map(point => (
                      <Typography key={point} component='li' sx={{ mb: 1 }}>
                        {point}
                      </Typography>
                    ))}
                  </Box>
                )}
              </TimelineContent>
            </TimelineItem>
          )
        })}
      </Timeline>
    </Box>
  )
}

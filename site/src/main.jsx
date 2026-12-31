import React from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import Home from './Home.jsx'
import { BetterKeyPage, RfPcbPage, RobotPage, Ece118Page, LittlefolioPage, SeymourPage, DevicesPage } from './ProjectPages.jsx'
import './styles.css'

// Each HTML entry sets data-page on <body>; one bundle renders whichever page it is.
const pages = { home: Home, betterkey: BetterKeyPage, 'rf-pcb': RfPcbPage, robot: RobotPage, ece118: Ece118Page, littlefolio: LittlefolioPage, seymour: SeymourPage, devices: DevicesPage }
const Page = pages[document.body.dataset.page] ?? Home

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Page />
    <Analytics />
  </React.StrictMode>
)

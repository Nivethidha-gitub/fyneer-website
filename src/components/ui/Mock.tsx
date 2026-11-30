import { ApiMock, FlowMock, MonitorMock, PhoneMock, ProcessMock, PwaMock, SiteMock, type Theme } from '../Mockups'
import { Fit } from '../../lib'
import type { MockKey } from '../../data/services'

/** Renders the illustrative interface for a service at its design width. */
export function MockFor({ k, theme = 'light' }: { k: MockKey; theme?: Theme }) {
  switch (k) {
    case 'site': return <Fit w={640}><SiteMock theme={theme} /></Fit>
    case 'mobile': return (
      <div className="duo">
        <div className="duo-a"><Fit w={220}><PhoneMock theme="light" /></Fit></div>
        <div className="duo-b"><Fit w={220}><PhoneMock theme="dark" /></Fit></div>
      </div>
    )
    case 'pwa': return <Fit w={330}><PwaMock theme={theme} /></Fit>
    case 'api': return <Fit w={420}><ApiMock /></Fit>
    case 'monitor': return <Fit w={360}><MonitorMock theme={theme} /></Fit>
    case 'flow': return <Fit w={480}><FlowMock theme={theme} /></Fit>
    case 'process': return <Fit w={330}><ProcessMock theme={theme} /></Fit>
  }
}

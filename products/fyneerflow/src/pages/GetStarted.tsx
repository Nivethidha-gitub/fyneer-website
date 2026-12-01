import { CalendarCheck, Clock, Download as Dl, Globe, Smartphone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Head, PageHead } from '../components/Bits'
import { Qr } from '../components/Qr'
import { LINKS, isSet } from '../config/site'

export default function GetStarted() {
  const web = isSet(LINKS.webApp), play = isSet(LINKS.playStore), ios = isSet(LINKS.appStore), apk = isSet(LINKS.apk)
  return (
    <>
      <Seo path="/get-started" />
      <PageHead title="Get started with FyneerFlow" lead="Use FyneerFlow on the web, or on your phone. We also set up new mosques personally. Request a demo and we will talk it through.">
        <div className="hero-btns"><Link to="/support" className="btn btn-primary btn-lg"><CalendarCheck size={20} /> Request a demo</Link></div>
      </PageHead>

      <section className="sec" aria-labelledby="get-h">
        <div className="wrap two">
          <div>
            <h2 id="get-h">Open the app</h2>
            <div className="dl-list">
              {web ? (
                <a className="btn btn-primary btn-lg" href={LINKS.webApp} target="_blank" rel="noopener noreferrer"><Globe size={20} /> Open the web app</a>
              ) : (
                <div className="dl-soon" role="status"><Clock size={20} /><div><b>Web app: link not connected yet</b><span>Placeholder. Add the web app address in the site settings.</span></div></div>
              )}
              {play ? (
                <a className="btn btn-outline btn-lg" href={LINKS.playStore} target="_blank" rel="noopener noreferrer"><Smartphone size={20} /> Get it on Google Play</a>
              ) : (
                <div className="dl-soon" role="status"><Clock size={20} /><div><b>Google Play: coming soon</b><span>Placeholder. The link is added when the app is published.</span></div></div>
              )}
              {ios && <a className="btn btn-outline btn-lg" href={LINKS.appStore} target="_blank" rel="noopener noreferrer"><Smartphone size={20} /> Get it on the App Store</a>}
              {apk && <a className="btn btn-outline btn-lg" href={LINKS.apk} download rel="noopener"><Dl size={20} /> Download the Android APK</a>}
            </div>
          </div>
          <div className="qr-box">
            {play ? (<><Qr value={LINKS.playStore} label="QR code for the FyneerFlow Google Play page" /><p>Scan to open the Google Play page.</p></>) : (
              <><div className="qr-empty" aria-hidden="true">QR</div><p>The QR code appears here once the Google Play link is added.</p></>
            )}
          </div>
        </div>
      </section>

      <section className="sec alt" aria-labelledby="inst-h">
        <div className="wrap two">
          <div>
            <Head id="inst-h" title="Getting started" />
            <ol className="steps plain">
              <li>Request a demo or email us. We learn how your committee keeps its records.</li>
              <li>We set up your mosque, with its details and members.</li>
              <li>Each person signs in with their own account and role.</li>
              <li>Start recording income and expenses.</li>
            </ol>
          </div>
          <div>
            <h3 style={{ marginTop: 74 }}>Installing the mobile app</h3>
            <ol className="steps plain">
              <li>Open the official store link from this page on your phone.</li>
              <li>Tap <b>Install</b>, then open FyneerFlow.</li>
              <li>Sign in with your account.</li>
            </ol>
            <p className="fine" style={{ color: 'var(--mut)', textAlign: 'left' }}>Install only from links on this page. Do not use unofficial copies.</p>
          </div>
        </div>
      </section>
    </>
  )
}

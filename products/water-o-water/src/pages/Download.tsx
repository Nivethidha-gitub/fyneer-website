import { Download as Dl, Smartphone, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { PageHead, Head } from '../components/Bits'
import { Qr } from '../components/Qr'
import { LINKS, SITE, isSet, siteUrl } from '../config/site'

export default function Download() {
  const play = isSet(LINKS.playStore), apk = isSet(LINKS.apk)
  const any = play || apk
  return (
    <>
      <Seo path="/download" />
      <PageHead title="Download the Water’O’Water app" lead={any ? 'Get the official Water’O’Water app. Use the links below.' : 'The app has not been published yet. Official download links will appear on this page as soon as they are available.'} />

      <section className="sec" aria-labelledby="get-h">
        <div className="wrap two">
          <div>
            <h2 id="get-h">Get the app</h2>
            <div className="dl-list">
              {play ? (
                <a className="btn btn-primary btn-lg" href={LINKS.playStore} target="_blank" rel="noopener noreferrer"><Smartphone size={20} /> Get it on Google Play</a>
              ) : (
                <div className="dl-soon" role="status"><Clock size={20} /><div><b>Google Play: coming soon</b><span>Placeholder. The link is added when the app is published.</span></div></div>
              )}
              {apk ? (
                <a className="btn btn-outline btn-lg" href={LINKS.apk} download rel="noopener"><Dl size={20} /> Download the Android APK</a>
              ) : (
                <div className="dl-soon" role="status"><Clock size={20} /><div><b>Android APK: not available</b><span>Shown only if an official APK is provided.</span></div></div>
              )}
            </div>
          </div>
          <div className="qr-box">
            {play ? (<><Qr value={LINKS.playStore} label="QR code for the Water'O'Water Google Play page" /><p>Scan to open the Google Play page.</p></>) : (
              <><div className="qr-empty" aria-hidden="true">QR</div><p>The QR code appears here once the Google Play link is added.</p></>
            )}
          </div>
        </div>
      </section>

      <section className="sec alt" aria-labelledby="inst-h">
        <div className="wrap two">
          <div>
            <Head id="inst-h" title="Installation steps" />
            <h3>From Google Play</h3>
            <ol className="steps plain">
              <li>Open the Google Play link on your Android phone.</li>
              <li>Tap <b>Install</b> and wait for it to finish.</li>
              <li>Open Water’O’Water and sign in with your role.</li>
            </ol>
          </div>
          <div>
            <h3 style={{ marginTop: 74 }}>From an APK file (only if officially provided)</h3>
            <ol className="steps plain">
              <li>Download the APK only from this page.</li>
              <li>Open the file. If Android asks, allow installs from your browser for this one install.</li>
              <li>Tap <b>Install</b>, then open the app.</li>
              <li>Turn the install permission off again afterwards.</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="sec" aria-label="Already have an account">
        <div className="wrap narrow">
          <h2>Already have an account?</h2>
          <p>Go to the <Link to="/login">Login page</Link> and choose your role. Questions? Email <a href={`mailto:${SITE.owner.email}`}>{SITE.owner.email}</a>. This page: {siteUrl('/download')}</p>
        </div>
      </section>
    </>
  )
}

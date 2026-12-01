import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'

export default function NotFound() {
  return (
    <>
      <Seo path="/404" />
      <section className="sec"><div className="wrap narrow" style={{ textAlign: 'center', padding: '80px 0' }}>
        <h1>Page not found</h1>
        <p className="lead">That page does not exist. Try one of these instead.</p>
        <div className="hero-btns" style={{ justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary btn-lg">Home</Link>
          <Link to="/download" className="btn btn-outline btn-lg">Download the app</Link>
        </div>
      </div></section>
    </>
  )
}

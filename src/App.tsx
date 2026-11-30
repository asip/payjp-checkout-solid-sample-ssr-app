import { Title } from '@solidjs/meta'
import { Loading } from 'solid-js'
import { Router } from './router'
import './App.css'

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <Title>Solid App</Title>
          {/* <nav>
            <a href={paths()}>Home</a>
          </nav> */}
          <Loading fallback={<main>Loading…</main>}>{props.children}</Loading>
        </>
      )}
    </Router>
  )
}

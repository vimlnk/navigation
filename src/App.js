import React from 'react'
import {
  BrowserRouter as Router,
  Link,
  Switch,
  Route,
  NavLink
} from 'react-router-dom/cjs/react-router-dom.min'

import Components from './components/Components'
import About from './components/About'
import NotFound from './components/NotFound'
import styles from './App.module.sass'

function App () {
  return (
    <Router>
      <nav>
        <ul>
          <li>
            <NavLink exact to='/' activeClassName={styles.active}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to='/components' activeClassName={styles.active}>Comp</NavLink>
          </li>
          <li>
            <NavLink to='/about' activeClassName={styles.active} >About</NavLink>
          </li>
        </ul>
      </nav>
      <Switch>
        <Route exact path='/'>
          <Home />
        </Route>
        <Route path='/components'>
          <Components />
        </Route>
        <Route path='/about'>
          <About />
        </Route>
        <Route path='*'><NotFound/></Route>
      </Switch>
    </Router>
  )
}

function Home () {
  return <div>Home</div>
}

export default App

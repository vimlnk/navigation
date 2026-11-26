import React from 'react'
import {
  Route,
  Switch,
  useRouteMatch,
  NavLink
} from 'react-router-dom/cjs/react-router-dom.min'
import Counter from './Counter'
import User from './User'
import styles from './Components.module.sass'

function Components () {
  const { path, url } = useRouteMatch()
  return (
    <div>
      <ul>
        <li>
          <NavLink to={`${url}/counter`} activeClassName={styles.active}>Counter</NavLink>
        </li>
        <li>
          <NavLink to={`${url}/user`} activeClassName={styles.active}>User</NavLink>
        </li>
      </ul>
      <Switch>
        <Route path={`${path}/counter`}>
          <Counter />
        </Route>
        <Route path={`${path}/user`}>
          <User/>
        </Route>
      </Switch>
    </div>
  )
}

export default Components

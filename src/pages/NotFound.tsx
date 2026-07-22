import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks'
import { useUi } from '../context'

export function NotFound() {
  usePageMeta('Page not found', 'The requested FORME page could not be found.')
  const { tx } = useUi()
  return <div className="not-found page-top page-gutter"><span>404</span><h1>{tx('This room is empty.')}</h1><p>{tx('The page you are looking for may have moved.')}</p><Link className="button button--dark" to="/">{tx('Return home')}</Link></div>
}

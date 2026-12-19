import { isRouteErrorResponse, useRouteError } from 'react-router-dom'

export default function Error() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : 'Произошла непредвиденная ошибка.'

  return (
    <main>
      <h1>Ошибка</h1>
      <p>{message}</p>
    </main>
  )
}

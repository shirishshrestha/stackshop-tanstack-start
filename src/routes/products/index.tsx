import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/products/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <div>Hello "/products/"!</div>
      <Link to="/products/$id" params={{ id: '1' }}>
        Go to Product 123
      </Link>
    </>
  )
}

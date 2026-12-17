import { SiteHeader } from '@/components/site/site-header'
import { Action } from '@/components/site/primitives'

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="container-x flex min-h-[80svh] flex-col justify-center pt-24">
        <p className="label-mono text-faint">404 / Not found</p>
        <h1 className="mt-4 text-5xl font-medium tracking-[-0.04em] md:text-7xl">Nothing at this address.</h1>
        <div className="mt-10">
          <Action href="/">Back to index</Action>
        </div>
      </main>
    </>
  )
}

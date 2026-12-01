import { AppWindow } from '../components/ui/AppWindow'
import { SteveJobsScanline } from '../components/ui/SteveJobsScanline'

export function ProductsPage() {
  return (
    <AppWindow title="Products & Experiments">
      <section className="mx-auto max-w-3xl p-5 sm:p-8">
        <h1 className="mb-5 text-2xl font-semibold sm:text-3xl">Steve Jobs scanline experiment</h1>
        <SteveJobsScanline />
      </section>
    </AppWindow>
  )
}

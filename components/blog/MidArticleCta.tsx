import Link from 'next/link'

export function MidArticleCta() {
  return (
    <aside className="my-10 rounded-xl border-2 border-primary/20 bg-primary/5 px-6 py-6 text-center">
      <p className="text-lg font-semibold text-primary">
        Getting new floors in Denver?{' '}
        <Link href="/free-estimate" className="underline decoration-2 underline-offset-2 hover:text-primary-600">
          Get a free estimate →
        </Link>
      </p>
    </aside>
  )
}

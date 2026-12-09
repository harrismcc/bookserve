import { Link, useCanGoBack, useRouter } from '@tanstack/react-router'
import type { LinkProps } from '@tanstack/react-router'
import { ChevronLeft } from 'lucide-react'

import { Button } from '#/components/ui/button'

// Returns to the previous page (keeping its scroll and loaded results), or to
// `fallback` when the page was opened directly.
export function BackButton({ fallback }: { fallback: LinkProps['to'] }) {
  const router = useRouter()
  const canGoBack = useCanGoBack()
  return (
    <Button
      asChild
      variant="ghost"
      size="sm"
      className="-mb-4 -ml-2.5 justify-self-start text-muted-foreground sm:col-span-full"
    >
      <Link
        to={fallback}
        onClick={(event) => {
          if (!canGoBack) return
          event.preventDefault()
          router.history.back()
        }}
      >
        <ChevronLeft />
        Back
      </Link>
    </Button>
  )
}

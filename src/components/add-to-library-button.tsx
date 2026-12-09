import { Link } from '@tanstack/react-router'
import { Check, CircleAlert, Plus } from 'lucide-react'

import { Button } from '#/components/ui/button'
import { Spinner } from '#/components/ui/spinner'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '#/components/ui/tooltip'
import { cn } from '#/lib/utils'

export type AddState =
  | { status: 'idle' | 'adding' }
  | { status: 'added'; bookId: string }
  | { status: 'error'; message: string }

// Adds a Market book; once it's in the library, opens it there. `onCover`
// renders a round icon button to sit on a book cover's corner.
export function AddToLibraryButton({
  state,
  onAdd,
  disabled,
  onCover,
  className,
}: {
  state: AddState
  onAdd: () => void
  disabled?: boolean
  onCover?: boolean
  className?: string
}) {
  if (onCover)
    return <CoverButton state={state} onAdd={onAdd} className={className} />
  if (state.status === 'added') {
    return (
      <Button asChild variant="secondary" className={className}>
        <Link to="/books/$bookId" params={{ bookId: state.bookId }}>
          <Check />
          In library
        </Link>
      </Button>
    )
  }
  const adding = state.status === 'adding'
  return (
    <Button className={className} disabled={adding || disabled} onClick={onAdd}>
      {adding ? <Spinner /> : <Plus />}
      {adding ? 'Adding…' : 'Add to library'}
    </Button>
  )
}

function CoverButton({
  state,
  onAdd,
  className,
}: {
  state: AddState
  onAdd: () => void
  className?: string
}) {
  const base = cn(
    'rounded-full shadow-md ring-1 ring-black/5 disabled:opacity-100',
    className,
  )
  const label =
    state.status === 'added'
      ? 'In library'
      : state.status === 'adding'
        ? 'Adding…'
        : state.status === 'error'
          ? 'Retry adding to library'
          : 'Add to library'
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {state.status === 'added' ? (
          <Button asChild size="icon" className={base} aria-label={label}>
            <Link to="/books/$bookId" params={{ bookId: state.bookId }}>
              <Check />
            </Link>
          </Button>
        ) : (
          <Button
            size="icon"
            variant="secondary"
            aria-label={label}
            disabled={state.status === 'adding'}
            onClick={onAdd}
            className={cn(
              base,
              'hover:bg-accent',
              state.status === 'error' && 'text-destructive',
            )}
          >
            {state.status === 'adding' ? (
              <Spinner />
            ) : state.status === 'error' ? (
              <CircleAlert />
            ) : (
              <Plus />
            )}
          </Button>
        )}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

import { ScrollArea, ScrollBar } from '#/components/ui/scroll-area'
import { cn } from '#/lib/utils'

// A horizontally scrolling row of book cards that bleeds into the page
// padding. Children are the `li`s.
export function BookRow({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <ScrollArea className="-mx-4">
      <ul className={cn('flex w-max gap-4 px-4 pb-4', className)}>
        {children}
      </ul>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}

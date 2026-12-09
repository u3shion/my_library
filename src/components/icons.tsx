import type { ReactNode, SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>
const icon = (children: ReactNode, props: IconProps) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{children}</svg>

export const PlusIcon = (props: IconProps) => icon(<><path d="M12 5v14M5 12h14" /></>, props)
export const SearchIcon = (props: IconProps) => icon(<><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>, props)
export const EditIcon = (props: IconProps) => icon(<><path d="m4 20 4.2-1 10.6-10.6a2 2 0 0 0-2.8-2.8L5.4 16.2 4 20Z" /><path d="m14.5 7.1 2.8 2.8" /></>, props)
export const TrashIcon = (props: IconProps) => icon(<><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5" /></>, props)
export const CloseIcon = (props: IconProps) => icon(<><path d="m6 6 12 12M18 6 6 18" /></>, props)
export const BookIcon = (props: IconProps) => icon(<><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" /><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20" /></>, props)
export const CheckIcon = (props: IconProps) => icon(<><path d="m5 12 4 4L19 6" /></>, props)
export const ClockIcon = (props: IconProps) => icon(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>, props)
export const BookmarkIcon = (props: IconProps) => icon(<><path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18l-6-4-6 4V4Z" /></>, props)

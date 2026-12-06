import type { ReactNode } from 'react'

export type IconProps = { size?: number | string; fill?: string; className?: string }

function Icon({ size = 18, fill = 'none', className }: IconProps): ReactNode {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12h8M12 8v8"/></svg>
}

export const Archive = Icon
export const BarChart3 = Icon
export const Bell = Icon
export const ChevronDown = Icon
export const ChevronRight = Icon
export const Cloud = Icon
export const Download = Icon
export const FileText = Icon
export const FolderOpen = Icon
export const Grid2X2 = Icon
export const HardDrive = Icon
export const Home = Icon
export const Image = Icon
export const LayoutGrid = Icon
export const Menu = Icon
export const MoreHorizontal = Icon
export const Play = Icon
export const Plus = Icon
export const Search = Icon
export const Settings = Icon
export const ShieldCheck = Icon
export const SlidersHorizontal = Icon
export const Upload = Icon
export const UserRound = Icon
export const Users = Icon
export const Video = Icon
export const X = Icon

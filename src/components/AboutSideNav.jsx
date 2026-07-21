import SideNav from './SideNav'

const items = [
  { id: 'about-section', label: 'About' },
  { id: 'cv-section',    label: 'CV' },
]

export default function AboutSideNav({ activeId, onSelect }) {
  return (
    <SideNav
      items={items}
      heading="Navigation"
      ariaLabel="About sections"
      activeId={activeId}
      onSelect={onSelect}
    />
  )
}

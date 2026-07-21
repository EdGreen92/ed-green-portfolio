import SideNav from './SideNav'

export default function ProjectSideNav({ projects, activeId, onSelect }) {
  const items = projects.map(({ id, number, title, subProjects }) => ({
    id,
    label: title,
    number,
    subItems: subProjects?.map(sp => ({ id: sp.id, label: sp.label })),
  }))

  const handleSelect = (id) => {
    const project = projects.find(p => p.id === id)
    // Parent click → scroll via first sub-project anchor (alias at project header position)
    if (project?.subProjects?.length) {
      onSelect(project.subProjects[0].id)
    } else {
      onSelect(id)
    }
  }

  return (
    <SideNav
      items={items}
      heading="Selected Work"
      ariaLabel="Projects"
      activeId={activeId}
      onSelect={handleSelect}
    />
  )
}

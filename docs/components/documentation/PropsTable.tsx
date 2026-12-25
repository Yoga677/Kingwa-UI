import type { ComponentPropDoc } from '../../docs/types'

interface PropsTableProps {
  props: ComponentPropDoc[]
}

export function PropsTable({ props }: PropsTableProps) {
  if (props.length === 0) {
    return null
  }

  return (
    <div className="docs-props-table-wrapper">
      <table className="docs-props-table">
        <thead>
          <tr>
            <th scope="col">Prop</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
            <th scope="col">Description</th>
          </tr>
        </thead>

        <tbody>
          {props.map((prop) => (
            <tr key={prop.name}>
              <td>
                <code>{prop.name}</code>
                {prop.required && (
                  <span className="docs-prop-required" title="Required">
                    *
                  </span>
                )}
              </td>

              <td>
                <code>{prop.type}</code>
              </td>

              <td>
                {prop.defaultValue ? (
                  <code>{prop.defaultValue}</code>
                ) : (
                  <span className="docs-prop-empty">—</span>
                )}
              </td>

              <td>{prop.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

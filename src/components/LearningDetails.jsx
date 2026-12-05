
import { Card } from './ui/Card.jsx'

export default function LearningDetails() {
  return (
    <Card>
      <h2 className="text-xl font-semibold text-fg">
        Learning Details
      </h2>

      <p className="mt-2 text-muted">
        This component was loaded dynamically when you clicked the button.
      </p>

      <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
        <li>React components</li>
        <li>Code splitting</li>
        <li>Dynamic imports</li>
        <li>Lazy loading</li>
      </ul>
    </Card>
  )
}

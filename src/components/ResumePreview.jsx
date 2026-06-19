import { useResume } from '../context/ResumeContext'
import SingleColumnLayout from './resume-templates/SingleColumnLayout'
import TwoColumnLayout from './resume-templates/TwoColumnLayout'
import ThreeColumnLayout from './resume-templates/ThreeColumnLayout'

export default function ResumePreview() {
  const { layout } = useResume()

  const renderLayout = () => {
    switch (layout) {
      case 'single':
        return <SingleColumnLayout />
      case 'two-column':
        return <TwoColumnLayout />
      case 'three-column':
        return <ThreeColumnLayout />
      default:
        return <TwoColumnLayout />
    }
  }

  return (
    <div className="w-full h-full overflow-auto bg-slate-200 flex items-start justify-center p-8">
      <div className="transform origin-top scale-[0.6] md:scale-[0.7] lg:scale-[0.8]">
        {renderLayout()}
      </div>
    </div>
  )
}

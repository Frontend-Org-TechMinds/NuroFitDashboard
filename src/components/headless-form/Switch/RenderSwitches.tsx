import RenderAsElementsCode from './Codes/RenderAsElements'
import { Card } from 'src/components/ui/card'

const RenderSwitches = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Rendering as Element</h4>
          <RenderAsElementsCode />
        </div>
      </div>
    </Card>
  )
}

export default RenderSwitches

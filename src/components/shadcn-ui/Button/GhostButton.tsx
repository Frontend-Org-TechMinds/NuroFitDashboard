import Ghostbutton from './code/GhostButtonCode'
import { Card } from 'src/components/ui/card'

const GhostButton = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Ghost Button</h4>
            <Ghostbutton />
          </div>
        </div>
      </Card>
    </>
  )
}

export default GhostButton

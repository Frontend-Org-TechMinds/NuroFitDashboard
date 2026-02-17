import Outlinebutton from './code/OutlineButtonCode'
import { Card } from 'src/components/ui/card'

const OutlineButton = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Outline Button</h4>
            <Outlinebutton />
          </div>
        </div>
      </Card>
    </>
  )
}

export default OutlineButton

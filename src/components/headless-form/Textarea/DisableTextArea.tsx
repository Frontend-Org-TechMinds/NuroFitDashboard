import DisableTextAreaCode from './Code/DisableTextAreaCode'
import { Card } from 'src/components/ui/card'

const DisableTextarea = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Disabled Textarea</h4>
          <DisableTextAreaCode />
        </div>
      </div>
    </Card>
  )
}

export default DisableTextarea

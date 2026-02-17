import BasictextareaCode from './Code/BasicTextareaCode'
import { Card } from 'src/components/ui/card'

const BasicTextarea = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Basic Textarea</h4>
          <BasictextareaCode />
        </div>
      </div>
    </Card>
  )
}

export default BasicTextarea

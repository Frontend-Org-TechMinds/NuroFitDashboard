import DefaultTextareaCode from './code/DefaultTextareaCode'
import { Card } from 'src/components/ui/card'

const DefaultTextarea = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Default Textarea</h4>
            <DefaultTextareaCode />
          </div>
        </div>
      </Card>
    </>
  )
}

export default DefaultTextarea

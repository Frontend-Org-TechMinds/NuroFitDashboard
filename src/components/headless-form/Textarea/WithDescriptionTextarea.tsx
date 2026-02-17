
import WithDescriptiontextareaCode from './Code/WithDescriptionTextareaCode'
import { Card } from 'src/components/ui/card'

const WithDescriptionTextarea = () => {
  return (

    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Discription With Textarea</h4>
          <WithDescriptiontextareaCode />
        </div>
      </div>
    </Card>
  )
}

export default WithDescriptionTextarea

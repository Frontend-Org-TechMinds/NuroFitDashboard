import BasicListCode from './Codes/BasicListCode'
import { Card } from 'src/components/ui/card'

const BasicListbox = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Basic Listbox</h4>
          <BasicListCode />
        </div>
      </div>
    </Card>
  )
}

export default BasicListbox

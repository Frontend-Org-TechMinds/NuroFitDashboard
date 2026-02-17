import LabelWithListCode from './Codes/LabelWithListcode'
import { Card } from 'src/components/ui/card'

const LabelListbox = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Label With Listbox</h4>
          <LabelWithListCode />
        </div>
      </div>
    </Card>
  )
}

export default LabelListbox

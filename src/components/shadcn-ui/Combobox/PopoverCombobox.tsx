import PopoverComboCode from './code/PopoverComboCode'
import { Card } from 'src/components/ui/card'

const PopoverCombobox = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <PopoverComboCode />
          </div>
        </div>
      </Card>
    </>
  )
}

export default PopoverCombobox


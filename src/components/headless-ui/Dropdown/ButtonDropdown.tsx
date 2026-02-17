import { Card } from 'src/components/ui/card'
import ButtonActionCode from "./Codes/ButtonActionCode"


const ButtonDropdown = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Button Action</h4>
            <ButtonActionCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default ButtonDropdown

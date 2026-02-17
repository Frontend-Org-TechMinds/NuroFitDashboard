import PopoverBgDropcode from "./Code/PopoverBgDropcode"
import { Card } from 'src/components/ui/card'


const PopoverBackdrops = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Popover Backdrop</h4>
            <PopoverBgDropcode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default PopoverBackdrops

import SepratingItemsCode from "./Codes/SepratingItemsCode"
import { Card } from 'src/components/ui/card'


const SepratorDropdown = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Separating Items</h4>
            <SepratingItemsCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default SepratorDropdown

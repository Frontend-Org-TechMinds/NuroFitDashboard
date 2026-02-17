import SpecifiedDefaultCode from "./Code/SpecifiedDefaultCode"
import { Card } from 'src/components/ui/card'

const SpecifiedTab = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Specifying The Default Tab</h4>
            <SpecifiedDefaultCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default SpecifiedTab

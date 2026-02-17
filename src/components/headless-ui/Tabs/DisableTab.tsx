import DisableTabCode from "./Code/DisableTabCode"
import { Card } from 'src/components/ui/card'

const DisableTab = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Disable Tab</h4>
            <DisableTabCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default DisableTab

import ManuallActiveTabCodes from "./Code/ManuallActiveTabCode"
import { Card } from 'src/components/ui/card'

const MannuallActiveTab = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Manually Active Tab</h4>
            <ManuallActiveTabCodes />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default MannuallActiveTab

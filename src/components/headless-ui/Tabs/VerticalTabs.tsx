import VerticalTabsCode from "./Code/VerticalTabsCode"
import { Card } from 'src/components/ui/card'

const VerticalTabs = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Vertical Tabs</h4>
            <VerticalTabsCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default VerticalTabs

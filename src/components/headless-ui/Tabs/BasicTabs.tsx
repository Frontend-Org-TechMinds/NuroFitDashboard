import BasicTabsCode from "./Code/BasicTabsCode"
import { Card } from 'src/components/ui/card'

const BasicTabs = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Basic Tabs</h4>
            <BasicTabsCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default BasicTabs

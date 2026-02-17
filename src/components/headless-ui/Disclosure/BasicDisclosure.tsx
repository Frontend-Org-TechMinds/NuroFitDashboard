import BasicDisclosureCode from "./Code/BasicDisclosureCode"
import { Card } from 'src/components/ui/card'

const BasicDisclosure = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Basic Disclosure</h4>
          <BasicDisclosureCode />
        </div>
      </div>
    </Card>
  )
}

export default BasicDisclosure

import ClosingDisclosureCode from "./Code/ClosingDisclosureCode"
import { Card } from 'src/components/ui/card'


const DisclosureManually = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Closing Disclosures Manually</h4>
            <ClosingDisclosureCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default DisclosureManually

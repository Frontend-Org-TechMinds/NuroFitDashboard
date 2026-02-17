import { Card } from 'src/components/ui/card'
import Basicaccordian from './code/BasicAccordiancode'

const BasicAccordion = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Basic Accordion</h4>
            <Basicaccordian />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BasicAccordion

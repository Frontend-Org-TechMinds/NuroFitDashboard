import SquareInputWithLblCode from './Codes/SquareInputCode'
import { Card } from 'src/components/ui/card'

const SquareInputWithLabel = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Square Input With Label</h4>
          <SquareInputWithLblCode />
        </div>
      </div>
    </Card>
  )
}

export default SquareInputWithLabel

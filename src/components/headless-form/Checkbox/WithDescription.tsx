import WithdescriptionCode from './Codes/WithDescriptionCode'
import { Card } from 'src/components/ui/card'

const WithDescription = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>With Discription</h4>
          <WithdescriptionCode />
        </div>
      </div>
    </Card>
  )
}

export default WithDescription

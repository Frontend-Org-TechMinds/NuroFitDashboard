import BasicCardInfo from './code/BasicCardCode'
import { Card } from 'src/components/ui/card'

const BasicCard = () => {
  return (
    <>

      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>card info</h4>
            <BasicCardInfo />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BasicCard

import Basicprogressbar from './code/BasicProgressbarCode'
import { Card } from 'src/components/ui/card'

const BasicProgressbar = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Basic Progress</h4>
            <Basicprogressbar />
          </div>
        </div>
      </Card>
    </>
  )
}

export default BasicProgressbar

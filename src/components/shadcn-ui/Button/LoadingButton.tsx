import Loadingbutton from './code/LoadingButtonCode'
import { Card } from 'src/components/ui/card'

const LoadingButton = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Loading Button</h4>
            <Loadingbutton />
          </div>
        </div>
      </Card>
    </>
  )
}

export default LoadingButton

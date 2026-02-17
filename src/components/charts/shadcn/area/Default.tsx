import { Card } from 'src/components/ui/card'
import ChartAreadefault from './code/DefaultCode'

const ChartAreaDefault = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Default</h4>
          <ChartAreadefault />
        </div>
      </div>
    </Card>
  )
}

export default ChartAreaDefault

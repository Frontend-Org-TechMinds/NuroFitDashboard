import { Card } from 'src/components/ui/card'
import ChartAreaaxes from './code/AxesCode'

const ChartAreaAxes = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Axes</h4>
          <ChartAreaaxes />
        </div>
      </div>
    </Card>
  )
}

export default ChartAreaAxes

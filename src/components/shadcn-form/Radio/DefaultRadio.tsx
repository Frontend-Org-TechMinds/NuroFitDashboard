import Defaultradio from './code/DefaultRadioCode'
import { Card } from 'src/components/ui/card'

const DefaultRadio = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Default Radio Group</h4>
          <Defaultradio />
        </div>
      </div>
    </Card>
  )
}

export default DefaultRadio

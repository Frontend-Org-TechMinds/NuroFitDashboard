import InputWithbutton from './code/InputWithButtonCode'
import { Card } from 'src/components/ui/card'

const Forminput = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Input With Button</h4>
          <InputWithbutton />
        </div>
      </div>
    </Card>
  )
}

export default Forminput

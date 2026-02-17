import HtmlFormsCodes from './Codes/HtmlFormsCodes'
import { Card } from 'src/components/ui/card'

const AllowCustomVal = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>HTML Forms</h4>
          <HtmlFormsCodes />
        </div>
      </div>
    </Card>
  )
}

export default AllowCustomVal

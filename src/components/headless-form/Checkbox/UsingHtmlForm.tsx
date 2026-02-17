import UsingHtmlformCode from './Codes/UsingHtmlFormCode'
import { Card } from 'src/components/ui/card'

const UsingHtmlForm = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>With HTML Forms</h4>
          <UsingHtmlformCode />
        </div>
      </div>
    </Card>
  )
}

export default UsingHtmlForm

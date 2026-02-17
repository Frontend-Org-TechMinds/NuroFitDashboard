import WithHtmlRadioFormCode from './Codes/WithHtmlRadioFormCode'
import { Card } from 'src/components/ui/card'

const WithHtmlForms = () => {
  return (

    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>With HTML forms</h4>
          <WithHtmlRadioFormCode />
        </div>
      </div>
    </Card>
  )
}

export default WithHtmlForms

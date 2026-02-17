import ListBoxWithHtmlCode from './Codes/ListBoxWithHtmlCode'
import { Card } from 'src/components/ui/card'

const ListBoxWithHtmlForm = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Using HTML forms</h4>
          <ListBoxWithHtmlCode />
        </div>
      </div>
    </Card>
  )
}

export default ListBoxWithHtmlForm

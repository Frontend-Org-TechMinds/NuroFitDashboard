import ListDescCode from './Codes/ListDescCode'
import { Card } from 'src/components/ui/card'

const ListboxWithDescription = () => {
  return (

    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Listbox With Description</h4>
          <ListDescCode />
        </div>
      </div>
    </Card>
  )
}

export default ListboxWithDescription

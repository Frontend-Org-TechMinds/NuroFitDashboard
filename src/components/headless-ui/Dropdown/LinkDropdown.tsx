import LinkDropdownCode from "./Codes/LinkDropdownCode"
import { Card } from 'src/components/ui/card'

const LinkDropdown = () => {
  return (
    <div>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Links Dropdown</h4>
            <LinkDropdownCode />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default LinkDropdown

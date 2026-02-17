import ButtonWithicon from './code/ButtonWithIconCode'
import { Card } from 'src/components/ui/card'

const ButtonWithIcon = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <h4 className='text-lg font-semibold mb-4'>Button With Icon</h4>
            <ButtonWithicon />
          </div>
        </div>
      </Card>
    </>
  )
}

export default ButtonWithIcon

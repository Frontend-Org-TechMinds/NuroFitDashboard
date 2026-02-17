import { Card } from "src/components/ui/card"
import TransitionDialogCode from "./Code/TransitionDialogCode"

const TranstionDialog = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>Transitions Dialog</h4>
          <TransitionDialogCode />
        </div>
      </div>
    </Card>
  )
}

export default TranstionDialog

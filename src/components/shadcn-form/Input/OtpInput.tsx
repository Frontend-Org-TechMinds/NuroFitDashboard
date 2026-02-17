import Otpinput from './code/OtpInputCode'
import { Card } from 'src/components/ui/card'

const OtpInput = () => {
  return (
    <Card className='p-0'>
      <div>
        <div className='p-6'>
          <h4 className='text-lg font-semibold mb-4'>OTP Input</h4>
          <Otpinput />
        </div>
      </div>
    </Card>
  )
}

export default OtpInput

import Notificationcard from './code/NotificationCardCode'
import { Card } from 'src/components/ui/card'

const NotificationCard = () => {
  return (
    <>
      <Card className='p-0'>
        <div>
          <div className='p-6'>
            <Notificationcard />
          </div>
        </div>
      </Card>
    </>
  )
}

export default NotificationCard

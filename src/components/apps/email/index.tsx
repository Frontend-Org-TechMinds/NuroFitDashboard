import { useState } from 'react';
import { EmailContextProvider } from 'src/context/EmailContext/index';
import EmailFilter from 'src/components/apps/email/EmailFilter';
import EmailSearch from 'src/components/apps/email/EmailSearch';
import EmailList from 'src/components/apps/email/EmailList';
import EmailContent from 'src/components/apps/email/EmailContent';
import { Sheet, SheetContent } from 'src/components/ui/sheet';
import CardBox from 'src/components/shared/CardBox';

const EmaiilApp = () => {
  const [isOpenEmail, setIsOpenEmail] = useState(false);
  const handleCloseEmail = () => setIsOpenEmail(false);

  const [isOpenMail, setIsOpenMail] = useState(false);
  return (
    <>
      <EmailContextProvider>
        <CardBox className="p-0 overflow-hidden">
          <div className="flex">
            {/* ------------------------------------------- */}
            {/* Left Part */}
            {/* ------------------------------------------- */}
            <Sheet open={isOpenEmail} onOpenChange={handleCloseEmail}>
              <SheetContent
                side="left"
                className="max-w-[240px] sm:max-w-[230px] w-full h-full lg:z-0 lg:hidden block"
              >
                <EmailFilter />
              </SheetContent>
            </Sheet>
            <div className="max-w-[240px] sm:max-w-[240px] w-full h-auto lg:block hidden">
              <EmailFilter />
            </div>

            {/* ------------------------------------------- */}
            {/* Middle part */}
            {/* ------------------------------------------- */}
            <div className="left-part lg:max-w-[340px] max-w-full md:border-e md:border-ld border-e-0  w-full px-0 pt-0">
              <EmailSearch onClick={() => setIsOpenEmail(true)} />
              <EmailList openMail={setIsOpenMail} />
            </div>
            {/* ------------------------------------------- */}
            {/* Detail part */}
            {/* ------------------------------------------- */}
            <EmailContent openMailValue={isOpenMail} onCloseMail={() => setIsOpenMail(false)} />
          </div>
        </CardBox>
      </EmailContextProvider>
    </>
  );
};
export default EmaiilApp;

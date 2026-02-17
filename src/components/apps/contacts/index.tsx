import { useState } from 'react';
import ContactFilter from 'src/components/apps/contacts/ContactFilter';
import ContactSearch from 'src/components/apps/contacts/ContactSearch';
import ContactListItem from 'src/components/apps/contacts/ContactListItem';
import ContactList from 'src/components/apps/contacts/ContactList';
import { Sheet, SheetContent } from 'src/components/ui/sheet';
import { ContactContextProvider } from 'src/context/ContactContext';
import CardBox from 'src/components/shared/CardBox';

const index = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleClose = () => setIsOpen(false);

  const [isOpenContact, setIsOpenContact] = useState(false);

  return (
    <>
      <ContactContextProvider>
        <CardBox className="p-0 overflow-hidden">
          <div className="flex">
            {/* ------------------------------------------- */}
            {/* Left Part */}
            {/* ------------------------------------------- */}
            <Sheet open={isOpen} onOpenChange={handleClose}>
              <SheetContent
                side="left"
                className="max-w-[230px] sm:max-w-[230px] w-full h-full lg:z-0 lg:hidden block"
              >
                <ContactFilter />
              </SheetContent>
            </Sheet>
            <div className="max-w-[230px] sm:max-w-[230px] w-full h-auto lg:block hidden">
              <ContactFilter />
            </div>

            {/* ------------------------------------------- */}
            {/* Middle part */}
            {/* ------------------------------------------- */}
            <div className="left-part lg:max-w-[340px] max-w-full lg:border-e lg:border-ld border-e-0  w-full px-0 pt-0">
              <ContactSearch onClick={() => setIsOpen(true)} />
              <ContactList openContact={setIsOpenContact} />
            </div>

            {/* ------------------------------------------- */}
            {/* Detail part */}
            {/* ------------------------------------------- */}
            <ContactListItem
              openContactValue={isOpenContact}
              onCloseContact={() => setIsOpenContact(false)}
            />
          </div>
        </CardBox>
      </ContactContextProvider>
    </>
  );
};

export default index;

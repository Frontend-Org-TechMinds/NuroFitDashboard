'use client'
import { Dispatch, SetStateAction, useContext, useState } from 'react'
import { Icon } from '@iconify/react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from 'src/components/ui/dialog'
import { Alert, AlertTitle } from 'src/components/ui/alert'
import SimpleBar from 'simplebar-react'
import { ContactContext } from 'src/context/ContactContext'
import AnimatedItem from 'src/components/AnimatedComponent/ListAnimation'
import { Button } from 'src/components/ui/button'
import { ContactType } from 'src/types/apps/contact'

type ContactListProps = {
  openContact: Dispatch<SetStateAction<boolean>>
}

function ContactList({ openContact }: ContactListProps) {
  const {
    selectedDepartment,
    contacts,
    deleteContact,
    starredContacts,
    toggleStarred,
    setSelectedContact,
    selectedContact,
    searchTerm,
  }: any = useContext(ContactContext)

  // Handle click on delete contact
  const handleDeleteClick = (contactId: number | any) => {
    deleteContact(contactId)
  }
  const [openContactModal, setOpenContactModal] = useState(false)
  const [contactId, setContactId] = useState<any>(null)

  // Filter contacts based on selected department and search query
  const filterContacts = (
    contacts: ContactType[],
    selectedDepartment: string,
    search: string
  ): ContactType[] => {
    let filteredContacts = [...contacts]

    if (selectedDepartment !== 'All') {
      if (selectedDepartment === 'Frequent') {
        filteredContacts = filteredContacts.filter(
          (contact) => contact.frequentlycontacted
        )
      } else if (selectedDepartment === 'Starred') {
        filteredContacts = filteredContacts.filter((contact) =>
          starredContacts.includes(contact.id)
        )
      } else {
        filteredContacts = filteredContacts.filter(
          (contact) => contact.department === selectedDepartment
        )
      }
    }

    if (searchTerm.trim() !== '') {
      const searchTermLower = search.toLowerCase()
      filteredContacts = filteredContacts.filter(
        (contact) =>
          contact.firstname.toLowerCase().includes(searchTermLower) ||
          contact.lastname.toLowerCase().includes(searchTermLower)
      )
    }

    return filteredContacts
  }

  // Get filtered contacts based on selected department and search query
  const filteredContacts = filterContacts(
    contacts,
    selectedDepartment,
    searchTerm
  )

  // Handle click on a contact to view details
  const handleContactClick = (contact: ContactType) => {
    setSelectedContact(contact)
    if (window.innerWidth < 1024) {
      openContact((prev) => !prev)
    }
  }
  return (
    <>
      <SimpleBar className='max-h-[600px] h-[calc(100vh_-_100px)]'>
        <div className='border-right border-color-divider text-bodytext  h-full w-full'>
          {selectedDepartment === 'Starred' && filteredContacts.length === 0 ? (
            <div className='px-6 pt-3'>
              <Alert variant='destructive'>
                <Icon icon='solar:info-circle-broken' height={18} />
                <AlertTitle className='ml-2'>
                  No starred contacts available.
                </AlertTitle>
              </Alert>
            </div>
          ) : searchTerm !== '' && filteredContacts.length === 0 ? (
            <div className='px-6 pt-3'>
              <Alert variant='destructive'>
                <Icon icon='solar:info-circle-broken' height={18} />
                <AlertTitle className='ml-2'>No contact found.</AlertTitle>
              </Alert>
            </div>
          ) : (
            <div className='flex flex-col gap-0.5'>
              {filteredContacts.map((contact, index) => (
                <AnimatedItem key={contact.id} index={index}>
                  <div
                    className={`cursor-pointer flex py-4 px-6 gap-3 items-center group bg-hover hover:bg-lighthover dark:hover:bg-darkmuted  ${selectedContact && selectedContact.id === contact.id
                      ? ' bg-lighthover dark:bg-darkmuted'
                      : 'bg-transparent'
                      }`}
                    onClick={() => {
                      handleContactClick(contact)
                    }}>
                    <img
                      src={contact.image}
                      width={40}
                      height={40}
                      alt='name'
                      className='rounded-full'
                    />
                    <div>
                      <h6 className={`text-sm group-hover:text-primary ${selectedContact && selectedContact.id === contact.id ? 'text-primary' : ''}`}>
                        {contact.firstname} {contact.lastname}
                      </h6>
                      <p className='text-xs text-bodytext font-medium mt-0.5'>
                        {contact.department}
                      </p>
                    </div>
                    <div className='flex ms-auto'>
                      <div
                        className='me-2'
                        onClick={() => toggleStarred(contact.id)}>
                        {starredContacts.includes(contact.id) ? (
                          <Icon
                            icon='solar:star-bold'
                            className='text-warning'
                            height='15'
                            fill='rgb(255, 193, 7)'
                          />
                        ) : (
                          <Icon icon='solar:star-line-duotone' height='15' />
                        )}
                      </div>
                      <div
                        onClick={() => {
                          {
                            setContactId(contact.id)
                            setOpenContactModal(true)
                          }
                        }}>
                        <Icon icon='solar:trash-bin-2-outline' height={15} className='hover:text-error' />
                      </div>
                    </div>
                  </div>
                </AnimatedItem>
              ))}
            </div>
          )}
        </div>
      </SimpleBar>
      <Dialog open={openContactModal} onOpenChange={setOpenContactModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">
              <Icon
                icon="tabler:info-circle"
                className="mx-auto mb-4 h-14 w-14 text-gray-400 dark:text-gray-200"
              />
              Are you sure you want to delete this contact?
            </DialogTitle>
            <DialogDescription className="text-center text-gray-500 dark:text-gray-400">
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="flex justify-center gap-4 pt-4">
            <Button
              className='rounded-md'
              onClick={() => {
                handleDeleteClick(contactId)
                setOpenContactModal(false)
              }}>
              Yes
            </Button>
            <Button
              variant='error'
              className='rounded-md'
              onClick={() => setOpenContactModal(false)}>
              No, cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default ContactList

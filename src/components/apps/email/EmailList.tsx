import { Dispatch, SetStateAction, useContext, useState } from 'react';
import { EmailContext } from 'src/context/EmailContext/index';
import { formatDistanceToNowStrict } from 'date-fns';
import SimpleBar from 'simplebar-react';
import { Icon } from '@iconify/react';
import { Badge } from 'src/components/ui/badge';
import { Checkbox } from 'src/components/ui/checkbox';
import AnimatedItem from 'src/components/AnimatedComponent/ListAnimation';

type MailListProps = {
  openMail: Dispatch<SetStateAction<boolean>>;
};

const EmailList = ({ openMail }: MailListProps) => {
  const {
    emails,
    setSelectedEmail,
    deleteEmail,
    filter,
    toggleStar,
    toggleImportant,
    searchQuery,
  } = useContext(EmailContext);
  const [checkedItems, setCheckedItems] = useState<{ [key: number]: boolean }>({});
  const [selectedEmailId, setSelectedEmailId] = useState(emails?.length > 0 ? emails[0].id : null);

  const handleCheckboxChange = (emailId: number) => {
    setCheckedItems((prevState) => ({
      ...prevState,
      [emailId]: !prevState[emailId],
    }));
  };

  const handleDelete = (emailId: number) => {
    deleteEmail(emailId);
  };

  const filteredEmails = searchQuery
    ? emails?.filter((email: { from: string }) =>
      email.from.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    : emails?.filter((email: { [x: string]: any; starred: any; label: any }) => {
      if (filter === 'starred') {
        return email.starred;
      } else if (['Promotional', 'Social', 'Health'].includes(filter as string)) {
        return email.label === filter;
      } else {
        return email[filter];
      }
    });

  const handleSelectEmail = (email: any) => {
    setSelectedEmail(email);
    setSelectedEmailId(email.id);
    setCheckedItems({});
  };

  return (
    <>
      <SimpleBar className="max-h-[600px] h-[calc(100vh_-_100px)]">
        <div className="border-right border-color-divider h-full w-full">
          {filteredEmails?.map((email) => (
            <AnimatedItem key={email.id} index={email.id}>
              <div
                key={email.id}
                className={`cursor-pointer  py-4 px-6 gap-3 items-center group bg-hover hover:bg-lighthover dark:hover:bg-darkmuted ${selectedEmailId === email.id ? 'bg-lighthover dark:bg-darkmuted' : ''} `}
              >
                <div
                  className="flex gap-3"
                  onClick={() => {
                    handleSelectEmail(email);
                    if (window.innerWidth < 1024) {
                      openMail(true);
                    }
                  }}
                >
                  <Checkbox
                    className="checkbox border border-border dark:border-darkborder h-[18px] w-[18px] shrink-0"
                    checked={checkedItems[email.id] || false}
                    onChange={() => handleCheckboxChange(email.id)}
                  />
                  <div className="w-full">
                    <div className="flex justify-between">
                      <h6
                        className={`text-sm  ${selectedEmailId === email.id ? 'text-primary' : 'group-hover:text-primary'
                          }`}
                      >
                        {email.from}
                      </h6>
                      {email.label == 'Promotional' ? (
                        <Badge variant={'primary'} className="rounded-md">
                          {email.label}
                        </Badge>
                      ) : email.label == 'Social' ? (
                        <Badge variant={'error'} className="rounded-md">
                          {email.label}
                        </Badge>
                      ) : email.label == 'Health' ? (
                        <Badge variant={'success'} className="rounded-md">
                          {email.label}
                        </Badge>
                      ) : (
                        <Badge variant={'primary'}>{email.label}</Badge>
                      )}
                    </div>
                    <p className="text-sm text-bodytext line-clamp-1 mt-2 mb-3">{email.subject}</p>
                    <div className="flex justify-between">
                      <div className="flex gap-2 text-bodytext items-center">
                        {email.starred ? (
                          <Icon
                            icon="solar:star-bold"
                            height="16"
                            className="text-warning"
                            onClick={() => toggleStar(email.id)}
                          />
                        ) : (
                          <Icon
                            icon="solar:star-line-duotone"
                            height="16"
                            onClick={() => toggleStar(email.id)}
                          />
                        )}
                        {email.important ? (
                          <Icon
                            icon="solar:info-circle-bold"
                            height="17"
                            className="text-info"
                            onClick={() => toggleImportant(email.id)}
                          />
                        ) : (
                          <Icon
                            icon="solar:info-circle-outline"
                            height="17"
                            onClick={() => toggleImportant(email.id)}
                          />
                        )}
                        {checkedItems[email.id] && (
                          <Icon
                            icon="solar:trash-bin-minimalistic-outline"
                            height="17"
                            className="text-dark dark:text-darklink"
                            onClick={() => handleDelete(email.id)}
                          />
                        )}
                      </div>
                      <p className="text-xs text-bodytext font-medium mt-0.5">
                        {formatDistanceToNowStrict(new Date(email.time), {
                          addSuffix: false,
                        })}{' '}
                        ago
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </SimpleBar>
    </>
  );
};
export default EmailList;

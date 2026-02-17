import { useContext, useState } from 'react';
import ChatAiListing from './ChatAiListing';
import { ChatAIContext } from 'src/context/AIChatContext';
import ChatAiContent from './ChatAiContent';
import ChatWindow from './ChatWindow';
import ChatAiMsgSent from './ChatAiMsgSent';
import { Sheet, SheetContent } from 'src/components/ui/sheet'
import CardBox from 'src/components/shared/CardBox';

const ChatAppAi = () => {
  const [isOpenChatAi, setIsOpenChatAi] = useState(false);
  const [showChatWindow, setShowChatWindow] = useState(false);
  const { sendMessage, setChatList } = useContext(ChatAIContext)!;

  const handleClose = () => setIsOpenChatAi(false);

  const handleStartChat = async (suggestionText: string) => {
    setShowChatWindow(true);
    await sendMessage(suggestionText, true);
  };

  const handleSearchSubmit = async (text: string) => {
    if (!text.trim()) return;
    await handleStartChat(text);
  };

  const handleFileUpload = async (file: File) => {
    const imageUrl = URL.createObjectURL(file);
    setShowChatWindow(true);
    setChatList((prev: any) => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: 'user',
        text: '',
        imageUrl,
      },
    ]);
    await sendMessage('Here is an image I uploaded.', true);
  };

  return (
    <>
      <CardBox className="p-0 overflow-hidden">
        <div className="flex min-h-[600px] h-[calc(100vh-300px)]">
          {/* ------------------------------------------- */}
          {/* Left Part */}
          {/* ------------------------------------------- */}
          <Sheet open={isOpenChatAi} onOpenChange={handleClose}>
            <SheetContent
              side='left'
              className='lg:hidden max-w-[350px] w-full'>
              <ChatAiListing setShowChatWindow={setShowChatWindow} />
            </SheetContent>
          </Sheet>
          <div className='hidden lg:block max-w-[350px] w-full'>
            <ChatAiListing setShowChatWindow={setShowChatWindow} />
          </div>
          {/* ------------------------------------------- */}
          {/* Right part */}
          {/* ------------------------------------------- */}
          <div className="grow w-[70%] shrink-0 flex flex-col">
            {!showChatWindow ? (
              <ChatAiContent
                onClickMobile={() => setIsOpenChatAi(true)}
                setShowChatWindow={setShowChatWindow}
                handleStartChat={handleStartChat}
              />
            ) : (
              <ChatWindow onClickMobile={() => setIsOpenChatAi(true)} />
            )}

            {/* <ChatMsgSent /> */}
            <ChatAiMsgSent onSearchSubmit={handleSearchSubmit} onFileUpload={handleFileUpload} />
          </div>
        </div>
      </CardBox>
    </>
  );
};

export default ChatAppAi;

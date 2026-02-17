import { Contacthandlers } from 'src/api/contacts/ContactsData';
import { Chathandlers } from 'src/api/chat/Chatdata';
import { Ecommercehandlers } from 'src/api/eCommerce/ProductsData';
import { PostHandlers } from 'src/api/userprofile/PostData';
import { UserDataHandlers } from 'src/api/userprofile/UsersData';
import { Bloghandlers } from 'src/api/blog/blogData';
import { NotesHandlers } from 'src/api/notes/NotesData';
import { TicketHandlers } from 'src/api/ticket/TicketData';
import { Emailhandlers } from 'src/api/email/EmailData';
import { InvoiceHandlers } from 'src/api/invoice/invoceLists';
import { Kanbanhandlers } from 'src/api/kanban/KanbanData';
import { ChatAiHandlers } from 'src/api/chat-ai/Chat';
import { ChatHistoryhandlers } from 'src/api/chat-ai/HistoryData';
import { ImageAiHandlers } from 'src/api/image-ai/ImageAi';
import { accountHandlers } from './accountHandlers';
import { rbacHandlers } from './rbacHandlers';

export const mockHandlers = [
  ...Contacthandlers,
  ...Chathandlers,
  ...Ecommercehandlers,
  ...UserDataHandlers,
  ...PostHandlers,
  ...Bloghandlers,
  ...NotesHandlers,
  ...TicketHandlers,
  ...Emailhandlers,
  ...InvoiceHandlers,
  ...Kanbanhandlers,
  ...ChatAiHandlers,
  ...ChatHistoryhandlers,
  ...ImageAiHandlers,
  ...accountHandlers,
  ...rbacHandlers,
];

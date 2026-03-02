// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { lazy } from 'react';
import { Navigate, createBrowserRouter } from "react-router";
import Loadable from '../layouts/full/shared/loadable/Loadable';
import FrontendLayout from 'src/layouts/blank/FrontendLayout';

/* ***Layouts**** */
const FullLayout = Loadable(lazy(() => import('../layouts/full/FullLayout')));
const BlankLayout = Loadable(lazy(() => import('../layouts/blank/BlankLayout')));

/* ****Pages***** */
const Dashboard1 = Loadable(lazy(() => import('../views/dashboard/Dashboard1')));
const Dashboard2 = Loadable(lazy(() => import('../views/dashboard/Dashboard2')));
const Dashboard3 = Loadable(lazy(() => import('../views/dashboard/Dashboard3')));

// landingpage
const Landingpage = Loadable(lazy(() => import('../views/pages/landingpages/LandingPages')));

// front end pages
const Homepage = Loadable(lazy(() => import('../views/pages/frontend-pages/Homepage')));
const About = Loadable(lazy(() => import('../views/pages/frontend-pages/About')));
const ContactPage = Loadable(lazy(() => import('../views/pages/frontend-pages/Contact')));
const Portfolio = Loadable(lazy(() => import('../views/pages/frontend-pages/Portfolio')));
const PagePricing = Loadable(lazy(() => import('../views/pages/frontend-pages/Pricing')));
const BlogPage = Loadable(lazy(() => import('../views/pages/frontend-pages/Blog')));
const BlogPost = Loadable(lazy(() => import('../views/pages/frontend-pages/BlogPost')));

/* ****Apps***** */
const Contact = Loadable(lazy(() => import('../views/apps/contacts/Contact')));
const Ecommerce = Loadable(lazy(() => import('../views/apps/ecommerce/Ecommerce')));
const EcommerceDetail = Loadable(lazy(() => import('../views/apps/ecommerce/EcommerceDetail')));
const EcommerceAddProduct = Loadable(lazy(() => import('../views/apps/ecommerce/EcommerceAddProduct')),);
const EcommerceEditProduct = Loadable(lazy(() => import('../views/apps/ecommerce/EcommerceEditProduct')),);
const EcomProductList = Loadable(lazy(() => import('../views/apps/ecommerce/EcomProductList')));
const EcomProductCheckout = Loadable(lazy(() => import('../views/apps/ecommerce/EcommerceCheckout')),);
const Blog = Loadable(lazy(() => import('../views/apps/blog/Blog')));
const BlogDetail = Loadable(lazy(() => import('../views/apps/blog/BlogDetail')));
const Chats = Loadable(lazy(() => import('../views/apps/chats/Chats')));
const UserProfile = Loadable(lazy(() => import('../views/apps/user-profile/UserProfile')));
const Followers = Loadable(lazy(() => import('../views/apps/user-profile/Followers')));
const Friends = Loadable(lazy(() => import('../views/apps/user-profile/Friends')));
const Gallery = Loadable(lazy(() => import('../views/apps/user-profile/Gallery')));
const InvoiceList = Loadable(lazy(() => import('../views/apps/invoice/List')));
const InvoiceCreate = Loadable(lazy(() => import('../views/apps/invoice/Create')));
const InvoiceDetail = Loadable(lazy(() => import('../views/apps/invoice/Detail')));
const InvoiceEdit = Loadable(lazy(() => import('../views/apps/invoice/Edit')));
const Notes = Loadable(lazy(() => import('../views/apps/notes/Notes')));
const Calendar = Loadable(lazy(() => import('../views/apps/calendar/BigCalendar')));
const Email = Loadable(lazy(() => import('../views/apps/email/Email')));
const Tickets = Loadable(lazy(() => import('../views/apps/tickets/Tickets')));
const CreateTickets = Loadable(lazy(() => import('../views/apps/tickets/CreateTickets')));
const Kanban = Loadable(lazy(() => import('../views/apps/kanban/Kanban')));
const ChatAi = Loadable(lazy(() => import('../views/apps/chat-ai/ChatAi')));
const ImageAI = Loadable(lazy(() => import('../views/apps/image-ai/ImageAI')));

// theme pages
const RollbaseCASL = Loadable(lazy(() => import('../views/pages/rollbaseCASL/RollbaseCASL')));
const Faq = Loadable(lazy(() => import('../views/pages/faq/Faq')));
const Pricing = Loadable(lazy(() => import('../views/pages/pricing/Pricing')));
const AccountSetting = Loadable(lazy(() => import('../views/pages/account-setting/AccountSetting')));
const Integrations = Loadable(lazy(() => import('../views/pages/integrations/Integrations')));
const ApiKeys = Loadable(lazy(() => import('../views/pages/api-keys/ApiKeys')));

// admin (NF) — views under views/users and views/roles
const AdminRoles = Loadable(lazy(() => import('../views/roles/Roles')));
const AdminRolesAdd = Loadable(lazy(() => import('../views/roles/AddRole')));
const AdminRolesEdit = Loadable(lazy(() => import('../views/roles/EditRole')));
const AdminUsers = Loadable(lazy(() => import('../views/users/Users')));
const AdminUsersAdd = Loadable(lazy(() => import('../views/users/AddUser')));
const AdminUsersEdit = Loadable(lazy(() => import('../views/users/EditUser')));
// NF Rooms & Suites / Partitions
const AdminRoomsList = Loadable(lazy(() => import('../views/rooms/List')));
const AdminRoomsCreate = Loadable(lazy(() => import('../views/rooms/Create')));
const AdminRoomsView = Loadable(lazy(() => import('../views/rooms/View')));
const AdminRoomsEdit = Loadable(lazy(() => import('../views/rooms/Edit')));
// Complaints
const AdminComplaintsList = Loadable(lazy(() => import('../views/complaints/List')));
const AdminComplaintsCreate = Loadable(lazy(() => import('../views/complaints/Create')));
const AdminComplaintsView = Loadable(lazy(() => import('../views/complaints/View')));
const AdminComplaintsEdit = Loadable(lazy(() => import('../views/complaints/Edit')));

// Reception — Patients
const ReceptionPatientsList = Loadable(lazy(() => import('../views/patients/List')));
const ReceptionPatientsCreate = Loadable(lazy(() => import('../views/patients/Create')));
const ReceptionPatientsEdit = Loadable(lazy(() => import('../views/patients/Edit')));
// Reception — Re-evaluation appointments
const ReceptionReEvaluationList = Loadable(lazy(() => import('../views/reEvaluation/List')));
const ReceptionReEvaluationCreate = Loadable(lazy(() => import('../views/reEvaluation/Create')));
const ReceptionReEvaluationEdit = Loadable(lazy(() => import('../views/reEvaluation/Edit')));
// Reception — Daily revenues
const ReceptionDailyRevenueList = Loadable(lazy(() => import('../views/dailyRevenue/List')));
const ReceptionDailyRevenueCreate = Loadable(lazy(() => import('../views/dailyRevenue/Create')));
// Reception — Receipts
const ReceptionReceiptsList = Loadable(lazy(() => import('../views/receipts/List')));
// Reception — Custody table
const ReceptionCustodyList = Loadable(lazy(() => import('../views/custody/List')));
// Reception — Patient balance & history
const ReceptionPatientBalance = Loadable(lazy(() => import('../views/patientBalance/PatientBalance')));
// Reception — Center inventory
const ReceptionInventoryList = Loadable(lazy(() => import('../views/inventory/List')));
const ReceptionInventoryCreate = Loadable(lazy(() => import('../views/inventory/Create')));
const ReceptionInventoryEdit = Loadable(lazy(() => import('../views/inventory/Edit')));
// Reception — Doctors' shifts (non-staff) for accounting
const ReceptionDoctorShiftsList = Loadable(lazy(() => import('../views/doctorShifts/List')));
// Specialist Doctor — each page in its own folder
const DoctorDailyCases = Loadable(lazy(() => import('../views/dailyCases/DailyCases')));
const DoctorPatientDetail = Loadable(lazy(() => import('../views/doctorPatientDetail/PatientDetail')));
const DoctorReEvaluationList = Loadable(lazy(() => import('../views/doctorReEvaluation/List')));
const DoctorReEvaluationReport = Loadable(lazy(() => import('../views/doctorReEvaluation/Report')));

// widget
const WidgetCards = Loadable(lazy(() => import('../views/widgets/cards/WidgetCards')));
const WidgetBanners = Loadable(lazy(() => import('../views/widgets/banners/WidgetBanners')));
const WidgetCharts = Loadable(lazy(() => import('../views/widgets/charts/WidgetCharts')));

// icons
const IconifyIcon = Loadable(lazy(() => import('../views/icons/IconifyIcons')));

const ShadcnTable = Loadable(lazy(() => import('../views/shadcn-tables/basic/ShadcnTable')));
const ShadcnHoverTable = Loadable(lazy(() => import('../views/shadcn-tables/hover-table/HoverTable')),);
const ShadcnCheckboxTable = Loadable(lazy(() => import('../views/shadcn-tables/checkbox-table/CheckboxTable')),);
const ShadcnStripedRowTable = Loadable(lazy(() => import('../views/shadcn-tables/striped-row/StripedRowTable')),);

//react tables
const ReactBasicTable = Loadable(lazy(() => import('../views/react-tables/basic/page')));
const ReactColumnVisibilityTable = Loadable(lazy(() => import('../views/react-tables/columnvisibility/page')),);
const ReactDenseTable = Loadable(lazy(() => import('../views/react-tables/dense/page')));
const ReactDragDropTable = Loadable(lazy(() => import('../views/react-tables/drag-drop/page')));
const ReactEditableTable = Loadable(lazy(() => import('../views/react-tables/editable/page')));
const ReactEmptyTable = Loadable(lazy(() => import('../views/react-tables/empty/page')));
const ReactExpandingTable = Loadable(lazy(() => import('../views/react-tables/expanding/page')));
const ReactFilterTable = Loadable(lazy(() => import('../views/react-tables/filtering/page')));
const ReactPaginationTable = Loadable(lazy(() => import('../views/react-tables/pagination/page')));
const ReactRowSelectionTable = Loadable(lazy(() => import('../views/react-tables/row-selection/page')),);
const ReactSortingTable = Loadable(lazy(() => import('../views/react-tables/sorting/page')));
const ReactStickyTable = Loadable(lazy(() => import('../views/react-tables/sticky/page')));

// charts
// apexcharts
const ApexAreaChart = Loadable(lazy(() => import('../views/charts/apex-charts/AreaChart')));
const ApexCandlestickChart = Loadable(lazy(() => import('../views/charts/apex-charts/CandlestickChart')),);
const ApexColumnChart = Loadable(lazy(() => import('../views/charts/apex-charts/ColumnChart')));
const ApexDoughnutChart = Loadable(lazy(() => import('../views/charts/apex-charts/DoughnutChart')));
const ApexGredientChart = Loadable(lazy(() => import('../views/charts/apex-charts/GredientChart')));
const ApexRadialbarChart = Loadable(lazy(() => import('../views/charts/apex-charts/RadialbarChart')),);
const ApexLineChart = Loadable(lazy(() => import('../views/charts/apex-charts/LineChart')));

// shadcn charts
const ShadcnAreaChart = Loadable(lazy(() => import('../views/charts/shadcn/AreaChart')));
const ShadcnBarChart = Loadable(lazy(() => import('../views/charts/shadcn/BarChart')));
const ShadcnLineChart = Loadable(lazy(() => import('../views/charts/shadcn/LineChart')));
const ShadcnPieChart = Loadable(lazy(() => import('../views/charts/shadcn/PieChart')));
const ShadcnRadarChart = Loadable(lazy(() => import('../views/charts/shadcn/RadarChart')));
const ShadcnRadialChart = Loadable(lazy(() => import('../views/charts/shadcn/RadialChart')));

// forms
const FormElements = Loadable(lazy(() => import('../views/forms/FormElements')));
const FormLayouts = Loadable(lazy(() => import('../views/forms/FormLayouts')));
const FormHorizontal = Loadable(lazy(() => import('../views/forms/FormHorizontal')));
const FormVertical = Loadable(lazy(() => import('../views/forms/FormVertical')));
const FormValidation = Loadable(lazy(() => import('../views/forms/FormValidation')));

const FormSelect2 = Loadable(lazy(() => import('../views/forms/FormSelect2')));
const FormAutocomplete = Loadable(lazy(() => import('../views/forms/FormAutocomplete')));
const FormDropzone = Loadable(lazy(() => import('../views/forms/FormDropzone')));

const FormExamples = Loadable(lazy(() => import('../views/forms/FormExamples')));
const FormRepeater = Loadable(lazy(() => import('../views/forms/FormRepeater')));
const FormWizard = Loadable(lazy(() => import('../views/forms/FormWizard')));

// shadcn ui
const ShadcnButton = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnButton')));
const ShadcnBadge = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnBadge')));
const ShadcnDropdown = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnDropdown')));
const ShadcnDialog = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnDialog')));
const ShadcnAlert = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnAlert')));
const ShadcnBreadcrumb = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnBreadcrumb')));
const ShadcnCurosel = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnCurosel')));
const ShadcnCard = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnCard')));
const ShadcnDatepicker = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnDatepicker')));
const ShadcnCombobox = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnCombobox')));
const ShadcnCollapsible = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnCollapsible')));
const ShadcnCommand = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnCommand')));
const ShadcnSkeleton = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnSkeleton')));
const ShadcnAvatar = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnAvatar')));
const ShadcnTooltip = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnTooltip')));
const ShadcnAccordion = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnAccordion')));
const ShadcnTab = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnTab')));
const ShadcnProgress = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnProgress')));
const ShadcnDrawer = Loadable(lazy(() => import('../views/shadcn-ui/ShadcnDrawer')));

// //Shadcn Forms
const ShadcnInput = Loadable(lazy(() => import('../views/shadcn-form/ShadcnInput')));
const ShadcnCheckbox = Loadable(lazy(() => import('../views/shadcn-form/ShadcnCheckbox')));
const ShadcnRadio = Loadable(lazy(() => import('../views/shadcn-form/ShadcnRadio')));
const ShadcnSelect = Loadable(lazy(() => import('../views/shadcn-form/ShadcnSelect')));

// headless-ui
const Dialog = Loadable(lazy(() => import('../views/headless-ui/Dialog')));
const Disclosure = Loadable(lazy(() => import('../views/headless-ui/Disclosure')));
const Dropdown = Loadable(lazy(() => import('../views/headless-ui/Dropdown')));
const Popover = Loadable(lazy(() => import('../views/headless-ui/Popover')));
const Tabs = Loadable(lazy(() => import('../views/headless-ui/Tabs')));
const Transition = Loadable(lazy(() => import('../views/headless-ui/Transition')));

// headless-ui
const HeadlessButtons = Loadable(lazy(() => import('../views/headless-form/HeadlessButtons')));
const HeadlessCheckbox = Loadable(lazy(() => import('../views/headless-form/HeadlessCheckbox')));
const HeadlessComboBox = Loadable(lazy(() => import('../views/headless-form/HeadlessComboBox')));
const HeadlessFieldset = Loadable(lazy(() => import('../views/headless-form/HeadlessFieldset')));
const HeadlessInput = Loadable(lazy(() => import('../views/headless-form/HeadlessInput')));
const HeadlessListbox = Loadable(lazy(() => import('../views/headless-form/HeadlessListbox')));
const HeadlessRadioGroup = Loadable(lazy(() => import('../views/headless-form/HeadlessRadioGroup')));
const HeadlessSelect = Loadable(lazy(() => import('../views/headless-form/HeadlessSelect')));
const HeadlessSwitch = Loadable(lazy(() => import('../views/headless-form/HeadlessSwitch')));
const HeadlessTextarea = Loadable(lazy(() => import('../views/headless-form/HeadlessTextarea')));

// authentication
const Login = Loadable(lazy(() => import('../views/authentication/auth1/Login')));
const Login2 = Loadable(lazy(() => import('../views/authentication/auth2/Login')));
const Register = Loadable(lazy(() => import('../views/authentication/auth1/Register')));
const Register2 = Loadable(lazy(() => import('../views/authentication/auth2/Register')));
const ForgotPassword = Loadable(lazy(() => import('../views/authentication/auth1/ForgotPassword')));
const ForgotPassword2 = Loadable(lazy(() => import('../views/authentication/auth2/ForgotPassword')),);
const TwoSteps = Loadable(lazy(() => import('../views/authentication/auth1/TwoSteps')));
const TwoSteps2 = Loadable(lazy(() => import('../views/authentication/auth2/TwoSteps')));
// const ErrorPage = Loadable(lazy(() => import('../views/authentication/Error')));
const Maintainance = Loadable(lazy(() => import('../views/authentication/Maintainance')));
const Error = Loadable(lazy(() => import('../views/authentication/Error')));

const Router = [
  {
    path: '/',
    element: <FullLayout />,
    children: [
      { path: '/', exact: true, element: <Dashboard1 /> },
      { path: '/dashboards/dashboard2', exact: true, element: <Dashboard2 /> },
      { path: '/dashboards/dashboard3', exact: true, element: <Dashboard3 /> },
      { path: '*', element: <Navigate to="/auth/404" /> },

      { path: '/apps/contacts', element: <Contact /> },
      { path: '/apps/ecommerce/shop', element: <Ecommerce /> },
      { path: '/apps/ecommerce/list', element: <EcomProductList /> },
      { path: '/apps/ecommerce/checkout', element: <EcomProductCheckout /> },
      { path: '/apps/ecommerce/addproduct', element: <EcommerceAddProduct /> },
      { path: '/apps/ecommerce/editproduct', element: <EcommerceEditProduct /> },
      { path: '/apps/ecommerce/detail/:id', element: <EcommerceDetail /> },
      { path: '/apps/blog/post', element: <Blog /> },
      { path: '/apps/blog/detail/:id', element: <BlogDetail /> },
      { path: '/apps/chats', element: <Chats /> },
      { path: '/apps/user-profile/profile', element: <UserProfile /> },
      { path: '/apps/user-profile/followers', element: <Followers /> },
      { path: '/apps/user-profile/friends', element: <Friends /> },
      { path: '/apps/user-profile/gallery', element: <Gallery /> },
      { path: '/apps/invoice/list', element: <InvoiceList /> },
      { path: '/apps/invoice/create', element: <InvoiceCreate /> },
      { path: '/apps/invoice/detail/:id', element: <InvoiceDetail /> },
      { path: '/apps/invoice/edit/:id', element: <InvoiceEdit /> },
      { path: '/apps/notes', element: <Notes /> },
      { path: '/apps/calendar', element: <Calendar /> },
      { path: '/apps/email', element: <Email /> },
      { path: '/apps/tickets', element: <Tickets /> },
      { path: '/apps/tickets/create', element: <CreateTickets /> },
      { path: '/apps/kanban', element: <Kanban /> },
      { path: '/apps/chat-ai', element: <ChatAi /> },
      { path: '/apps/image-ai', element: <ImageAI /> },

      { path: '/theme-pages/casl', element: <RollbaseCASL /> },
      { path: '/theme-pages/pricing', element: <Pricing /> },
      { path: '/theme-pages/faq', element: <Faq /> },
      { path: '/theme-pages/account-settings', element: <AccountSetting /> },
      { path: '/theme-pages/integrations', element: <Integrations /> },
      { path: '/theme-pages/apikey', element: <ApiKeys /> },

      // NF Admin
      { path: '/admin/roles', element: <AdminRoles /> },
      { path: '/admin/roles/add', element: <AdminRolesAdd /> },
      { path: '/admin/roles/edit/:id', element: <AdminRolesEdit /> },
      { path: '/admin/users', element: <AdminUsers /> },
      { path: '/admin/users/add', element: <AdminUsersAdd /> },
      { path: '/admin/users/edit/:id', element: <AdminUsersEdit /> },
      { path: '/admin/rooms', element: <AdminRoomsList /> },
      { path: '/admin/rooms/create', element: <AdminRoomsCreate /> },
      { path: '/admin/rooms/:id', element: <AdminRoomsView /> },
      { path: '/admin/rooms/:id/edit', element: <AdminRoomsEdit /> },
      { path: '/admin/complaints', element: <AdminComplaintsList /> },
      { path: '/admin/complaints/create', element: <AdminComplaintsCreate /> },
      { path: '/admin/complaints/:id/edit', element: <AdminComplaintsEdit /> },
      { path: '/admin/complaints/:id', element: <AdminComplaintsView /> },

      // Reception
      { path: '/reception/patients', element: <ReceptionPatientsList /> },
      { path: '/reception/patients/create', element: <ReceptionPatientsCreate /> },
      { path: '/reception/patients/:id/edit', element: <ReceptionPatientsEdit /> },
      { path: '/reception/re-evaluation', element: <ReceptionReEvaluationList /> },
      { path: '/reception/re-evaluation/create', element: <ReceptionReEvaluationCreate /> },
      { path: '/reception/re-evaluation/:id/edit', element: <ReceptionReEvaluationEdit /> },
      { path: '/reception/daily-revenue', element: <ReceptionDailyRevenueList /> },
      { path: '/reception/daily-revenue/create', element: <ReceptionDailyRevenueCreate /> },
      { path: '/reception/receipts', element: <ReceptionReceiptsList /> },
      { path: '/reception/receipts/create', element: <Navigate to="/reception/receipts" replace /> },
      { path: '/reception/custody', element: <ReceptionCustodyList /> },
      { path: '/reception/custody/create', element: <Navigate to="/reception/custody" replace /> },
      { path: '/reception/patient-balance', element: <ReceptionPatientBalance /> },
      { path: '/reception/inventory', element: <ReceptionInventoryList /> },
      { path: '/reception/inventory/create', element: <ReceptionInventoryCreate /> },
      { path: '/reception/inventory/:id/edit', element: <ReceptionInventoryEdit /> },
      { path: '/reception/doctor-shifts', element: <ReceptionDoctorShiftsList /> },

      // Specialist Doctor
      { path: '/doctor/daily-cases', element: <DoctorDailyCases /> },
      { path: '/doctor/patients/:id', element: <DoctorPatientDetail /> },
      { path: '/doctor/re-evaluation', element: <DoctorReEvaluationList /> },
      { path: '/doctor/re-evaluation/:id/report', element: <DoctorReEvaluationReport /> },

      { path: '/widgets/cards', element: <WidgetCards /> },
      { path: '/widgets/banners', element: <WidgetBanners /> },
      { path: '/widgets/charts', element: <WidgetCharts /> },

      { path: '/icons/Iconify', element: <IconifyIcon /> },

      { path: '/shadcn-tables/basic', element: <ShadcnTable /> },
      { path: '/shadcn-tables/hover', element: <ShadcnHoverTable /> },
      { path: '/shadcn-tables/checkbox', element: <ShadcnCheckboxTable /> },
      { path: '/shadcn-tables/striped-row', element: <ShadcnStripedRowTable /> },

      { path: '/react-tables/basic', element: <ReactBasicTable /> },
      { path: '/react-tables/column-visibility', element: <ReactColumnVisibilityTable /> },
      { path: '/react-tables/drag-drop', element: <ReactDragDropTable /> },
      { path: '/react-tables/dense', element: <ReactDenseTable /> },
      { path: '/react-tables/editable', element: <ReactEditableTable /> },
      { path: '/react-tables/empty', element: <ReactEmptyTable /> },
      { path: '/react-tables/expanding', element: <ReactExpandingTable /> },
      { path: '/react-tables/filtering', element: <ReactFilterTable /> },
      { path: '/react-tables/pagination', element: <ReactPaginationTable /> },
      { path: '/react-tables/row-selection', element: <ReactRowSelectionTable /> },
      { path: '/react-tables/sorting', element: <ReactSortingTable /> },
      { path: '/react-tables/sticky', element: <ReactStickyTable /> },

      { path: '/charts/apex-charts/area', element: <ApexAreaChart /> },
      { path: '/charts/apex-charts/line', element: <ApexLineChart /> },
      { path: '/charts/apex-charts/gradient', element: <ApexGredientChart /> },
      { path: '/charts/apex-charts/candlestick', element: <ApexCandlestickChart /> },
      { path: '/charts/apex-charts/column', element: <ApexColumnChart /> },
      { path: '/charts/apex-charts/doughnut', element: <ApexDoughnutChart /> },
      { path: '/charts/apex-charts/radialbar', element: <ApexRadialbarChart /> },

      { path: '/charts/shadcn/area', element: <ShadcnAreaChart /> },
      { path: '/charts/shadcn/bar', element: <ShadcnBarChart /> },
      { path: '/charts/shadcn/line', element: <ShadcnLineChart /> },
      { path: '/charts/shadcn/pie', element: <ShadcnPieChart /> },
      { path: '/charts/shadcn/radar', element: <ShadcnRadarChart /> },
      { path: '/charts/shadcn/radial', element: <ShadcnRadialChart /> },

      { path: '/forms/form-validation', element: <FormValidation /> },
      { path: '/forms/form-horizontal', element: <FormHorizontal /> },
      { path: '/forms/form-vertical', element: <FormVertical /> },
      { path: '/forms/form-layouts', element: <FormLayouts /> },
      { path: '/forms/form-elements', element: <FormElements /> },

      { path: '/forms/form-select2', element: <FormSelect2 /> },
      { path: '/forms/form-autocomplete', element: <FormAutocomplete /> },
      { path: '/forms/form-dropzone', element: <FormDropzone /> },
      { path: '/forms/form-examples', element: <FormExamples /> },
      { path: '/forms/form-repeater', element: <FormRepeater /> },
      { path: '/forms/form-wizard', element: <FormWizard /> },


      { path: '/shadcn-ui/badge', element: <ShadcnBadge /> },
      { path: '/shadcn-ui/buttons', element: <ShadcnButton /> },
      { path: '/shadcn-ui/dropdown', element: <ShadcnDropdown /> },
      { path: '/shadcn-ui/dialogs', element: <ShadcnDialog /> },
      { path: '/shadcn-ui/alert', element: <ShadcnAlert /> },
      { path: '/shadcn-ui/breadcrumb', element: <ShadcnBreadcrumb /> },
      { path: '/shadcn-ui/carousel', element: <ShadcnCurosel /> },
      { path: '/shadcn-ui/card', element: <ShadcnCard /> },
      { path: '/shadcn-ui/datepicker', element: <ShadcnDatepicker /> },
      { path: '/shadcn-ui/combobox', element: <ShadcnCombobox /> },
      { path: '/shadcn-ui/collapsible', element: <ShadcnCollapsible /> },
      { path: '/shadcn-ui/command', element: <ShadcnCommand /> },
      { path: '/shadcn-ui/skeleton', element: <ShadcnSkeleton /> },
      { path: '/shadcn-ui/avatar', element: <ShadcnAvatar /> },
      { path: '/shadcn-ui/tooltip', element: <ShadcnTooltip /> },
      { path: '/shadcn-ui/accordion', element: <ShadcnAccordion /> },
      { path: '/shadcn-ui/tab', element: <ShadcnTab /> },
      { path: '/shadcn-ui/progressbar', element: <ShadcnProgress /> },
      { path: '/shadcn-ui/drawer', element: <ShadcnDrawer /> },

      { path: '/shadcn-form/input', element: <ShadcnInput /> },
      { path: '/shadcn-form/select', element: <ShadcnSelect /> },
      { path: '/shadcn-form/checkbox', element: <ShadcnCheckbox /> },
      { path: '/shadcn-form/radio', element: <ShadcnRadio /> },

      { path: '/headless-ui/dialog', element: <Dialog /> },
      { path: '/headless-ui/disclosure', element: <Disclosure /> },
      { path: '/headless-ui/dropdown', element: <Dropdown /> },
      { path: '/headless-ui/popover', element: <Popover /> },
      { path: '/headless-ui/tabs', element: <Tabs /> },
      { path: '/headless-ui/transition', element: <Transition /> },
      { path: '/headless-form/buttons', element: <HeadlessButtons /> },
      { path: '/headless-form/checkbox', element: <HeadlessCheckbox /> },
      { path: '/headless-form/combobox', element: <HeadlessComboBox /> },
      { path: '/headless-form/fieldset', element: <HeadlessFieldset /> },
      { path: '/headless-form/input', element: <HeadlessInput /> },
      { path: '/headless-form/listbox', element: <HeadlessListbox /> },
      { path: '/headless-form/radiogroup', element: <HeadlessRadioGroup /> },
      { path: '/headless-form/select', element: <HeadlessSelect /> },
      { path: '/headless-form/switch', element: <HeadlessSwitch /> },
      { path: '/headless-form/textarea', element: <HeadlessTextarea /> },

    ],
  },
  {
    path: '/',
    element: <BlankLayout />,
    children: [
      {
        path: '/frontend-pages',
        element: <FrontendLayout />,
        children: [
          { path: 'homepage', element: <Homepage /> },
          { path: 'aboutus', element: <About /> },
          { path: 'contact', element: <ContactPage /> },
          { path: 'portfolio', element: <Portfolio /> },
          { path: 'pricing', element: <PagePricing /> },
          { path: 'blog', element: <BlogPage /> },
          { path: 'blog/detail/:id', element: <BlogPost /> },
        ]
      },
      { path: '/auth/auth1/login', element: <Login /> },
      { path: '/auth/auth2/login', element: <Login2 /> },
      { path: '/auth/auth1/register', element: <Register /> },
      { path: '/auth/auth2/register', element: <Register2 /> },
      { path: '/auth/auth1/forgot-password', element: <ForgotPassword /> },
      { path: '/auth/auth2/forgot-password', element: <ForgotPassword2 /> },
      { path: '/auth/auth1/two-steps', element: <TwoSteps /> },
      { path: '/auth/auth2/two-steps', element: <TwoSteps2 /> },
      { path: '/auth/maintenance', element: <Maintainance /> },
      { path: '/landingpage', element: <Landingpage /> },
      { path: '404', element: <Error /> },
      { path: '/auth/404', element: <Error /> },
      { path: '*', element: <Navigate to="/auth/404" /> },
    ],
  }
  ,
];

const router = createBrowserRouter(Router)

export default router;

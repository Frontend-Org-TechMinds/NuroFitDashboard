export interface ChildItem {
  id?: number | string;
  name?: string;
  icon?: any;
  children?: ChildItem[];
  item?: any;
  url?: any;
  color?: string;
  disabled?: boolean;
  subtitle?: string;
  badge?: boolean;
  badgeType?: string;
  badgeContent?: string;
}

export interface MenuItem {
  heading?: string;
  name?: string;
  icon?: any;
  id?: number;
  to?: string;
  items?: MenuItem[];
  children?: ChildItem[];
  url?: any;
  disabled?: boolean;
  subtitle?: string;
  badge?: boolean;
  badgeType?: string;
}

import { uniqueId } from "lodash";


const SidebarContent: MenuItem[] = [


  {
    id: 1,
    name: "sidebar.dashboard",
    items: [
      {
        heading: "sidebar.dashboards",
        children: [
          {
            name: "sidebar.dashboard1",
            icon: "solar:atom-line-duotone",
            id: uniqueId(),
            url: "/",
          },
          {
            name: "sidebar.dashboard2",
            icon: "solar:chart-line-duotone",
            id: uniqueId(),
            url: "/dashboards/dashboard2",
          },
          {
            name: "sidebar.dashboard3",
            icon: "solar:screencast-2-line-duotone",
            id: uniqueId(),
            url: "/dashboards/dashboard3",
          },
          {
            name: "sidebar.landingpage",
            icon: "solar:bill-list-line-duotone",
            id: uniqueId(),
            url: "/landingpage",
          },
        ],
      },

      {
        heading: "sidebar.frontendPages",
        children: [
          {
            name: "sidebar.homepage",
            icon: "solar:home-smile-line-duotone",
            id: uniqueId(),
            url: "/frontend-pages/homepage",
          },
          {
            name: "sidebar.aboutUs",
            icon: "solar:info-circle-line-duotone",
            id: uniqueId(),
            url: "/frontend-pages/aboutus",
          },
          {
            name: "sidebar.blog",
            icon: "solar:document-line-duotone",
            id: uniqueId(),
            url: "/frontend-pages/blog",
          },
          {
            name: "sidebar.blogDetails",
            icon: "solar:notebook-square-line-duotone",
            id: uniqueId(),
            url: "/frontend-pages/blog/detail/streaming-video-way-before-it-was-cool-go-dark-tomorrow",
          },
          {
            name: "sidebar.contactUs",
            icon: "solar:mailbox-line-duotone",
            id: uniqueId(),
            url: "/frontend-pages/contact",
          },
          {
            name: "sidebar.portfolio",
            icon: "solar:gallery-minimalistic-line-duotone",
            id: uniqueId(),
            url: "/frontend-pages/portfolio",
          },
          {
            name: "sidebar.pricing",
            icon: "solar:dollar-minimalistic-line-duotone",
            id: uniqueId(),
            url: "/frontend-pages/pricing",
          },
        ],
      },
    ],
  },

  {
    id: 12,
    name: "sidebar.nfAdmin",
    items: [
      {
        heading: "sidebar.administration",
        children: [
          {
            name: "sidebar.roles",
            icon: "solar:shield-user-line-duotone",
            id: uniqueId(),
            url: "/admin/roles",
          },
          {
            name: "sidebar.users",
            icon: "solar:users-group-rounded-line-duotone",
            id: uniqueId(),
            url: "/admin/users",
          },
          {
            name: "sidebar.roomsAndSuites",
            icon: "solar:sofa-2-line-duotone",
            id: uniqueId(),
            url: "/admin/rooms",
          },
          {
            name: "sidebar.complaints",
            icon: "solar:chat-round-dots-line-duotone",
            id: uniqueId(),
            url: "/admin/complaints",
          },
        ],
      },
    ],
  },

  {
    id: 13,
    name: "sidebar.reception",
    items: [
      {
        heading: "sidebar.reception",
        children: [
          {
            name: "sidebar.patients",
            icon: "solar:users-group-rounded-line-duotone",
            id: uniqueId(),
            url: "/reception/patients",
          },
          {
            name: "sidebar.reEvaluationAppointments",
            icon: "solar:calendar-mark-line-duotone",
            id: uniqueId(),
            url: "/reception/re-evaluation",
          },
          {
            name: "sidebar.dailyRevenues",
            icon: "solar:dollar-minimalistic-line-duotone",
            id: uniqueId(),
            url: "/reception/daily-revenue",
          },
          {
            name: "sidebar.receipts",
            icon: "solar:document-text-line-duotone",
            id: uniqueId(),
            url: "/reception/receipts",
          },
          {
            name: "sidebar.custody",
            icon: "solar:wallet-money-line-duotone",
            id: uniqueId(),
            url: "/reception/custody",
          },
          {
            name: "sidebar.patientBalance",
            icon: "solar:user-id-line-duotone",
            id: uniqueId(),
            url: "/reception/patient-balance",
          },
          {
            name: "sidebar.inventory",
            icon: "solar:box-minimalistic-line-duotone",
            id: uniqueId(),
            url: "/reception/inventory",
          },
          {
            name: "sidebar.doctorShifts",
            icon: "solar:calendar-date-line-duotone",
            id: uniqueId(),
            url: "/reception/doctor-shifts",
          },
        ],
      },
    ],
  },

  {
    id: 14,
    name: "sidebar.doctor",
    items: [
      {
        heading: "sidebar.doctor",
        children: [
          {
            name: "sidebar.doctorDailyCases",
            icon: "solar:clipboard-list-line-duotone",
            id: uniqueId(),
            url: "/doctor/daily-cases",
          },
          {
            name: "sidebar.doctorReEvaluation",
            icon: "solar:document-text-line-duotone",
            id: uniqueId(),
            url: "/doctor/re-evaluation",
          },
        ],
      },
    ],
  },

  {
    id: 2,
    name: "sidebar.apps",
    items: [
      {
        heading: "sidebar.apps",
        children: [
          {
            name: 'sidebar.ai',
            icon: 'solar:star-circle-linear',
            id: uniqueId(),
            children: [
              {
                id: uniqueId(),
                name: 'sidebar.chat',
                url: '/apps/chat-ai',
                badge: true,
                badgeType: 'filled',
                badgeContent: 'sidebar.new',
              },
              {
                id: uniqueId(),
                name: 'sidebar.image',
                url: '/apps/image-ai',
                badge: true,
                badgeType: 'filled',
                badgeContent: 'sidebar.new',
              },
            ],
          },
          {
            id: uniqueId(),
            name: "sidebar.contacts",
            icon: "solar:phone-line-duotone",
            url: "/apps/contacts",
          },
          {
            name: "sidebar.ecommerce",
            id: uniqueId(),
            icon: "solar:cart-3-line-duotone",
            children: [
              {
                id: uniqueId(),
                name: "sidebar.shop",
                url: "/apps/ecommerce/shop",
              },
              {
                id: uniqueId(),
                name: "sidebar.details",
                url: "/apps/ecommerce/detail/3",
              },
              {
                id: uniqueId(),
                name: "sidebar.list",
                url: "/apps/ecommerce/list",
              },
              {
                id: uniqueId(),
                name: "sidebar.checkout",
                url: "/apps/ecommerce/checkout",
              },
              {
                id: uniqueId(),
                name: "sidebar.addProduct",
                url: "/apps/ecommerce/addproduct",
              },
              {
                id: uniqueId(),
                name: "sidebar.editProduct",
                url: "/apps/ecommerce/editproduct",
              },
            ],
          },
          {
            name: "sidebar.blogs",
            id: uniqueId(),
            icon: "solar:widget-add-line-duotone",
            children: [
              {
                id: uniqueId(),
                name: "sidebar.blogPost",
                url: "/apps/blog/post",
              },
              {
                id: uniqueId(),
                name: "sidebar.blogDetail",
                url: "/apps/blog/detail/streaming-video-way-before-it-was-cool-go-dark-tomorrow",
              },
            ],
          },
          {
            id: uniqueId(),
            name: "sidebar.chats",
            icon: "solar:chat-round-line-line-duotone",
            url: "/apps/chats",
          },
          {
            name: "sidebar.userProfile",
            id: uniqueId(),
            icon: "solar:shield-user-outline",
            children: [
              {
                id: uniqueId(),
                name: "sidebar.profile",
                url: "/apps/user-profile/profile",
              },
              {
                id: uniqueId(),
                name: "sidebar.followers",
                url: "/apps/user-profile/followers",
              },
              {
                id: uniqueId(),
                name: "sidebar.friends",
                url: "/apps/user-profile/friends",
              },
              {
                id: uniqueId(),
                name: "sidebar.gallery",
                url: "/apps/user-profile/gallery",
              },
            ],
          },

          {
            name: "sidebar.invoice",
            id: uniqueId(),
            icon: "solar:bill-check-outline",
            children: [
              {
                id: uniqueId(),
                name: "sidebar.list",
                url: "/apps/invoice/list",
              },
              {
                id: uniqueId(),
                name: "sidebar.details",
                url: "/apps/invoice/detail/PineappleInc",
              },
              {
                id: uniqueId(),
                name: "sidebar.create",
                url: "/apps/invoice/create",
              },
              {
                id: uniqueId(),
                name: "sidebar.edit",
                url: "/apps/invoice/edit/PineappleInc",
              },
            ],
          },

          {
            id: uniqueId(),
            name: "sidebar.notes",
            icon: "solar:document-text-outline",
            url: "/apps/notes",
          },
          {
            id: uniqueId(),
            name: "sidebar.calendar",
            icon: "solar:calendar-mark-line-duotone",
            url: "/apps/calendar",
          },
          {
            id: uniqueId(),
            name: "sidebar.email",
            icon: "solar:letter-linear",
            url: "/apps/email",
          },
          {
            id: uniqueId(),
            name: "sidebar.tickets",
            icon: "solar:ticker-star-outline",
            url: "/apps/tickets",
          },
          {
            id: uniqueId(),
            name: "sidebar.kanban",
            icon: "solar:notebook-linear",
            url: "/apps/kanban",
          },
        ],
      },
    ]
  },

  {
    id: 3,
    name: "sidebar.pages",
    items: [
      {
        heading: "sidebar.pages",
        children: [
          {
            name: "sidebar.accountSetting",
            icon: "solar:settings-minimalistic-line-duotone",
            id: uniqueId(),
            url: "/theme-pages/account-settings",
          },
          {
            name: "sidebar.faq",
            icon: "solar:question-circle-line-duotone",
            id: uniqueId(),
            url: "/theme-pages/faq",
          },
          {
            name: "sidebar.pricing",
            icon: "solar:dollar-minimalistic-linear",
            id: uniqueId(),
            url: "/theme-pages/pricing",
          },
          {
            name: "sidebar.rollBaseAccess",
            icon: "solar:accessibility-broken",
            id: uniqueId(),
            url: "/theme-pages/casl",
          },
          {
            id: uniqueId(),
            name: "sidebar.integrations",
            icon: "solar:home-add-linear",
            url: "/theme-pages/integrations",
            badge: true,
            badgeType: 'filled',
            badgeContent: 'sidebar.new',
          },
          {
            id: uniqueId(),
            name: "sidebar.apiKeys",
            icon: "solar:key-linear",
            url: "/theme-pages/apikey",
            badge: true,
            badgeType: 'filled',
            badgeContent: 'sidebar.new',
          },
        ],
      },
      {
        heading: "sidebar.widgets",
        children: [
          {
            id: uniqueId(),
            name: "sidebar.cards",
            icon: "solar:cardholder-line-duotone",
            url: "/widgets/cards",
          },
          {
            id: uniqueId(),
            name: "sidebar.banners",
            icon: "solar:align-vertical-spacing-line-duotone",
            url: "/widgets/banners",
          },
          {
            id: uniqueId(),
            name: "sidebar.charts",
            icon: "solar:chart-square-line-duotone",
            url: "/widgets/charts",
          },
        ],
      },
      {
        heading: "sidebar.icons",
        children: [
          {
            id: uniqueId(),
            name: "sidebar.iconifyIcons",
            icon: "solar:sticker-smile-circle-outline",
            url: "/icons/iconify",
          },
        ],
      },
    ],
  },
  {
    id: 5,
    name: "sidebar.tables",
    items: [
      {
        heading: "sidebar.reactTables",
        children: [
          {
            id: uniqueId(),
            name: "Basic",
            icon: "solar:round-transfer-vertical-broken",
            url: "/react-tables/basic",
          },
          {
            id: uniqueId(),
            name: "Dense",
            icon: "solar:round-transfer-vertical-broken",
            url: "/react-tables/dense",
          },
          {
            id: uniqueId(),
            name: "Sorting",
            icon: "solar:round-transfer-vertical-broken",
            url: "/react-tables/sorting",
          },
          {
            id: uniqueId(),
            name: "Filtering",
            icon: "solar:round-transfer-vertical-broken",
            url: "/react-tables/filtering",
          },
          {
            id: uniqueId(),
            name: "Pagination",
            icon: "solar:round-transfer-vertical-broken",
            url: "/react-tables/pagination",
          },
          {
            id: uniqueId(),
            name: "Row Selection",
            icon: "solar:round-transfer-vertical-broken",
            url: "/react-tables/row-selection",
          },
          {
            id: uniqueId(),
            name: "Column Visibility",
            icon: "solar:round-transfer-vertical-broken",
            url: "/react-tables/column-visibility",
          },
          {
            id: uniqueId(),
            name: "Editable",
            icon: "solar:round-transfer-vertical-broken",
            url: "/react-tables/editable",
          },
          {
            id: uniqueId(),
            name: "Sticky",
            icon: "solar:round-transfer-vertical-broken",
            url: "/react-tables/sticky",
          },
          {
            id: uniqueId(),
            name: "Drag & Drop",
            icon: "solar:round-transfer-vertical-broken",
            url: "/react-tables/drag-drop",
          },
          {
            id: uniqueId(),
            name: "Empty",
            icon: "solar:round-transfer-vertical-broken",
            url: "/react-tables/empty",
          },
          {
            id: uniqueId(),
            name: "Expanding",
            icon: "solar:round-transfer-vertical-broken",
            url: "/react-tables/expanding",
          },
        ],
      },
      {
        heading: "Shadcn Table",
        children: [
          {
            id: uniqueId(),
            name: "Basic",
            icon: "solar:command-line-duotone",
            url: "/shadcn-tables/basic",
          },
          {
            id: uniqueId(),
            name: "Striped Row Table",
            icon: "solar:command-line-duotone",
            url: "/shadcn-tables/striped-row",
          }, {
            id: uniqueId(),
            name: "Hover Table",
            icon: "solar:command-line-duotone",
            url: "/shadcn-tables/hover",
          }, {
            id: uniqueId(),
            name: "Checkbox Table",
            icon: "solar:command-line-duotone",
            url: "/shadcn-tables/checkbox",
          },
        ]
      },
    ],
  },

  {
    id: 6,
    name: "Charts",
    items: [
      {
        heading: "Apex Charts",
        children: [
          {
            name: "Line Chart",
            icon: "solar:chart-square-line-duotone",
            id: uniqueId(),
            url: "/charts/apex-charts/line",
          },
          {
            name: "Area Chart",
            icon: "solar:graph-new-broken",
            id: uniqueId(),
            url: "/charts/apex-charts/area",
          },
          {
            name: "Gradient Chart",
            icon: "solar:round-graph-outline",
            id: uniqueId(),
            url: "/charts/apex-charts/gradient",
          },
          {
            name: "Candlestick",
            icon: "solar:chandelier-outline",
            id: uniqueId(),
            url: "/charts/apex-charts/candlestick",
          },
          {
            name: "Column",
            icon: "solar:chart-2-bold-duotone",
            id: uniqueId(),
            url: "/charts/apex-charts/column",
          },
          {
            name: "Doughnut & Pie",
            icon: "solar:pie-chart-2-linear",
            id: uniqueId(),
            url: "/charts/apex-charts/doughnut",
          },
          {
            name: "Radialbar & Radar",
            icon: "solar:graph-line-duotone",
            id: uniqueId(),
            url: "/charts/apex-charts/radialbar",
          },
        ],
      },
      {
        heading: "Shadcn Charts",
        children: [
          {
            name: "Line Chart",
            icon: "solar:chart-square-line-duotone",
            id: uniqueId(),
            url: "/charts/shadcn/line",
          },
          {
            name: "Area Chart",
            icon: "solar:graph-new-broken",
            id: uniqueId(),
            url: "/charts/shadcn/area",
          },
          {
            name: "Radar Chart",
            icon: "solar:round-graph-outline",
            id: uniqueId(),
            url: "/charts/shadcn/radar",
          },
          {
            name: "Bar Chart",
            icon: "solar:chandelier-outline",
            id: uniqueId(),
            url: "/charts/shadcn/bar",
          },
          {
            name: "Doughnut & Pie",
            icon: "solar:pie-chart-2-linear",
            id: uniqueId(),
            url: "/charts/shadcn/pie",
          },
          {
            name: "Radialbar & Radar",
            icon: "solar:graph-line-duotone",
            id: uniqueId(),
            url: "/charts/shadcn/radial",
          },
        ],
      },
    ],
  },

  {
    id: 7,
    name: "Forms",
    items: [
      {
        heading: "Forms",
        children: [
          {
            id: uniqueId(),
            name: "Forms Elements",
            icon: "solar:text-selection-line-duotone",
            url: "/forms/form-elements",
          },
          {
            id: uniqueId(),
            name: "Forms Layouts",
            icon: "solar:document-text-outline",
            url: "/forms/form-layouts",
          },
          {
            id: uniqueId(),
            name: "Forms Horizontal",
            icon: "solar:slider-horizontal-line-duotone",
            url: "/forms/form-horizontal",
          },
          {
            id: uniqueId(),
            name: "Forms Vertical",
            icon: "solar:slider-vertical-line-duotone",
            url: "/forms/form-vertical",
          },
          {
            id: uniqueId(),
            name: "Form Validation",
            icon: "solar:bill-check-linear",
            url: "/forms/form-validation",
          },
          {
            id: uniqueId(),
            name: "Form Examples",
            icon: "solar:document-text-outline",
            url: "/forms/form-examples",
          },
          {
            id: uniqueId(),
            name: "Repeater Form",
            icon: "solar:slider-horizontal-line-duotone",
            url: "/forms/form-repeater",
          },
          {
            id: uniqueId(),
            name: "Form Wizard",
            icon: "solar:text-selection-line-duotone",
            url: "/forms/form-wizard",
          },
        ],
      },
      {
        heading: "Form Addons",
        children: [
          {
            id: uniqueId(),
            name: "Select2",
            url: "/forms/form-select2",
            icon: "solar:check-read-line-duotone"
          },
          {
            id: uniqueId(),
            name: "Autocomplete",
            url: "/forms/form-autocomplete",
            icon: "solar:sort-by-alphabet-line-duotone"
          },
          {
            id: uniqueId(),
            name: "Dropzone",
            url: "/forms/form-dropzone",
            icon: "solar:waterdrops-line-duotone"
          },
        ],
      },
      {
        heading: "Shadcn Form UI",
        children: [
          {
            id: uniqueId(),
            name: "Button",
            icon: "solar:airbuds-case-minimalistic-line-duotone",
            url: "/shadcn-ui/buttons",
          },
          {
            id: uniqueId(),
            name: "Input",
            icon: "solar:text-circle-linear",
            url: "/shadcn-form/input",
          },
          {
            id: uniqueId(),
            name: "Select",
            icon: "solar:round-alt-arrow-down-outline",
            url: "/shadcn-form/select",
          },
          {
            id: uniqueId(),
            name: "Checkbox",
            icon: "solar:shield-check-linear",
            url: "/shadcn-form/checkbox",
          },
          {
            id: uniqueId(),
            name: "Radio",
            icon: "solar:record-linear",
            url: "/shadcn-form/radio",
          },
          {
            id: uniqueId(),
            name: "Combobox",
            icon: "solar:wad-of-money-outline",
            url: "/shadcn-ui/combobox",
          },
          {
            id: uniqueId(),
            name: "Command",
            icon: "solar:command-outline",
            url: "/shadcn-ui/command",
          }
        ],
      },
    ],
  },

  {
    id: 8,
    name: "Shadcn Ui",
    items: [
      {
        heading: "Shadcn Ui",
        children: [

          {
            id: uniqueId(),
            name: "Badge",
            icon: "solar:tag-horizontal-line-duotone",
            url: "/shadcn-ui/badge",
          },
          {
            id: uniqueId(),
            name: "Dropdowns",
            icon: "solar:airbuds-case-line-duotone",
            url: "/shadcn-ui/dropdown",
          },
          {
            id: uniqueId(),
            name: "Dialogs",
            icon: "solar:bolt-line-duotone",
            url: "/shadcn-ui/dialogs",
          },
          {
            id: uniqueId(),
            name: "Alert",
            icon: "solar:flag-line-duotone",
            url: "/shadcn-ui/alert",
          },
          {
            id: uniqueId(),
            name: "Breadcrumbs",
            icon: "solar:slider-minimalistic-horizontal-line-duotone",
            url: "/shadcn-ui/breadcrumb",
          },

          {
            id: uniqueId(),
            name: "Carousel",
            icon: "solar:align-horizonta-spacing-line-duotone",
            url: "/shadcn-ui/carousel",
          },

          {
            id: uniqueId(),
            name: "Card",
            icon: "solar:card-line-duotone",
            url: "/shadcn-ui/card",
          },
          {
            id: uniqueId(),
            name: "Datepicker",
            icon: "solar:calendar-search-linear",
            url: "/shadcn-ui/datepicker",
          },
          {
            id: uniqueId(),
            name: "Collapsible",
            icon: "solar:list-up-minimalistic-bold-duotone",
            url: "/shadcn-ui/collapsible",
          },
          {
            id: uniqueId(),
            name: "Skeleton",
            icon: "solar:soundwave-bold-duotone",
            url: "/shadcn-ui/skeleton",
          },
          {
            id: uniqueId(),
            name: "Avatar",
            icon: "solar:user-line-duotone",
            url: "/shadcn-ui/avatar",
          },

          {
            id: uniqueId(),
            name: "Tooltip",
            icon: "solar:feed-line-duotone",
            url: "/shadcn-ui/tooltip",
          },
          {
            name: "Accordion",
            icon: "solar:round-alt-arrow-down-outline",
            id: uniqueId(),
            url: "/shadcn-ui/accordion",
          },
          {
            id: uniqueId(),
            name: "Tab",
            icon: "solar:box-minimalistic-line-duotone",
            url: "/shadcn-ui/tab",
          },
          {
            id: uniqueId(),
            name: "Progressbar",
            icon: "solar:programming-line-duotone",
            url: "/shadcn-ui/progressbar",
          },
          {
            id: uniqueId(),
            name: "Drawer",
            icon: "solar:laptop-minimalistic-line-duotone",
            url: "/shadcn-ui/drawer",
          },
        ],
      }
    ],
  },

  {
    id: 9,
    name: "Headless",
    items: [
      {
        heading: "Headless Ui Elements",
        children: [
          {
            name: "Dropdown",
            icon: "solar:round-alt-arrow-down-outline",
            id: uniqueId(),
            url: "/headless-ui/dropdown",
          },
          {
            name: "Disclosure",
            icon: "solar:accumulator-broken",
            id: uniqueId(),
            url: "/headless-ui/disclosure",
          },
          {
            name: "Dialog",
            icon: "solar:smartphone-update-line-duotone",
            id: uniqueId(),
            url: "/headless-ui/dialog",
          },
          {
            name: "Popover",
            icon: "solar:airbuds-case-charge-line-duotone",
            id: uniqueId(),
            url: "/headless-ui/popover",
          },
          {
            name: "Tabs",
            icon: "solar:clapperboard-text-linear",
            id: uniqueId(),
            url: "/headless-ui/tabs",
          },
          {
            name: "Transition",
            icon: "solar:round-transfer-horizontal-line-duotone",
            id: uniqueId(),
            url: "/headless-ui/transition",
          },
        ],
      },
      {
        heading: "Headless Form Elements",
        children: [
          {
            id: uniqueId(),
            name: "Buttons",
            icon: "solar:adhesive-plaster-outline",
            url: "/headless-form/buttons",
          },
          {
            id: uniqueId(),
            name: "Checkbox",
            icon: "solar:check-circle-linear",
            url: "/headless-form/checkbox",
          },
          {
            id: uniqueId(),
            name: "Combobox",
            icon: "solar:archive-down-minimlistic-broken",
            url: "/headless-form/combobox",
          },
          {
            id: uniqueId(),
            name: "Fieldset",
            icon: "solar:password-minimalistic-input-outline",
            url: "/headless-form/fieldset",
          },
          {
            id: uniqueId(),
            name: "Input",
            icon: "solar:text-italic-circle-linear",
            url: "/headless-form/input",
          },
          {
            id: uniqueId(),
            name: "Listbox",
            icon: "solar:list-check-linear",
            url: "/headless-form/listbox",
          },
          {
            id: uniqueId(),
            name: "Radio Group",
            icon: "solar:round-graph-linear",
            url: "/headless-form/radiogroup",
          },
          {
            id: uniqueId(),
            name: "Select",
            icon: "solar:minimize-square-3-outline",
            url: "/headless-form/select",
          },
          {
            id: uniqueId(),
            name: "Switch",
            icon: "solar:branching-paths-down-outline",
            url: "/headless-form/switch",
          },
          {
            id: uniqueId(),
            name: "Textarea",
            icon: "solar:text-square-2-linear",
            url: "/headless-form/textarea",
          },
        ],
      },
    ],
  },

  {
    id: 10,
    name: "Auth",
    items: [
      {
        heading: "Auth",
        children: [
          {
            name: "Error",
            icon: "solar:bug-minimalistic-line-duotone",
            id: uniqueId(),
            url: "/auth/404",
          },
          {
            name: "Side Login",
            icon: "solar:login-3-line-duotone",
            id: uniqueId(),
            url: "/auth/auth1/login",
          },
          {
            name: "Boxed Login",
            icon: "solar:login-3-line-duotone",
            id: uniqueId(),
            url: "/auth/auth2/login",
          },
          {
            name: "Side Register",
            icon: "solar:user-plus-rounded-line-duotone",
            id: uniqueId(),
            url: "/auth/auth1/register",
          },
          {
            name: "Boxed Register",
            icon: "solar:user-plus-rounded-line-duotone",
            id: uniqueId(),
            url: "/auth/auth2/register",
          },
          {
            name: "Side Forgot Pwd",
            icon: "solar:password-outline",
            id: uniqueId(),
            url: "/auth/auth1/forgot-password",
          },
          {
            name: "Boxed Forgot Pwd",
            icon: "solar:password-outline",
            id: uniqueId(),
            url: "/auth/auth2/forgot-password",
          },
          {
            name: "Side Two Steps",
            icon: "solar:password-outline",
            id: uniqueId(),
            url: "/auth/auth1/two-steps",
          },
          {
            name: "Boxed Two Steps",
            icon: "solar:password-outline",
            id: uniqueId(),
            url: "/auth/auth2/two-steps",
          },
          {
            name: "Maintenance",
            icon: "solar:settings-outline",
            id: uniqueId(),
            url: "/auth/maintenance",
          },
        ],
      },
    ],
  },

  {
    id: 11,
    name: "Menu",
    items: [
      {
        heading: "Multi level",
        children: [
          {
            name: "Menu Level",
            icon: "solar:widget-add-line-duotone",
            id: uniqueId(),
            children: [
              {
                id: uniqueId(),
                name: "Level 1",
                url: "",
              },
              {
                id: uniqueId(),
                name: "Level 1.1",
                icon: "fad:armrecording",
                url: "",
                children: [
                  {
                    id: uniqueId(),
                    name: "Level 2",
                    url: "",
                  },
                  {
                    id: uniqueId(),
                    name: "Level 2.1",
                    icon: "fad:armrecording",
                    url: "",
                    children: [
                      {
                        id: uniqueId(),
                        name: "Level 3",
                        url: "",
                      },
                      {
                        id: uniqueId(),
                        name: "Level 3.1",
                        url: "",
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        heading: "More Options",
        children: [
          {
            id: uniqueId(),
            url: "",
            name: "Applications",
            icon: "solar:check-circle-bold",
            color: "text-primary",
          },
          {
            id: uniqueId(),
            url: "",
            name: "Form Options",
            icon: "solar:check-circle-bold",
            color: "text-secondary",
          },
          {
            id: uniqueId(),
            url: "",
            name: "Table Variations",
            icon: "solar:check-circle-bold",
            color: "text-info",
          },
          {
            id: uniqueId(),
            url: "",
            name: "Charts Selection",
            icon: "solar:check-circle-bold",
            color: "text-warning",
          },
          {
            id: uniqueId(),
            url: "",
            name: "Widget",
            icon: "solar:check-circle-bold",
            color: "text-success",
          },
        ],
      },
    ],
  },
];

export default SidebarContent;

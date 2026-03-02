import { uniqueId } from "lodash";

const Menuitems = [
  {
    id: uniqueId(),
    title: "sidebar.dashboard",
    icon: "solar:layers-line-duotone",
    href: "",
    children: [
      {
        title: "sidebar.dashboard1",
        icon: "solar:atom-line-duotone",
        id: uniqueId(),
        href: "/",
      },
      {
        title: "sidebar.dashboard2",
        icon: "solar:chart-line-duotone",
        id: uniqueId(),
        href: "/dashboards/dashboard2",
      },
      {
        title: "sidebar.dashboard3",
        icon: "solar:screencast-2-line-duotone",
        id: uniqueId(),
        href: "/dashboards/dashboard3",
      },

      {
        id: uniqueId(),
        title: "sidebar.frontendPages",
        icon: "solar:home-angle-linear",
        href: "",
        children: [
          {
            title: "sidebar.homepage",
            id: uniqueId(),
            href: "/frontend-pages/homepage",
          },
          {
            title: "sidebar.aboutUs",
            id: uniqueId(),
            href: "/frontend-pages/aboutus",
          },
          {
            title: "sidebar.blog",
            id: uniqueId(),
            href: "/frontend-pages/blog",
          },
          {
            title: "sidebar.blogDetails",
            id: uniqueId(),
            href: "/frontend-pages/blog/detail/streaming-video-way-before-it-was-cool-go-dark-tomorrow",
          },
          {
            title: "sidebar.contactUs",
            id: uniqueId(),
            href: "/frontend-pages/contact",
          },
          {
            title: "sidebar.portfolio",
            id: uniqueId(),
            href: "/frontend-pages/portfolio",
          },
          {
            title: "sidebar.pricing",
            id: uniqueId(),
            href: "/frontend-pages/pricing",
          },

        ],
      },
      {
        title: "sidebar.landingpage",
        icon: "solar:bill-list-line-duotone",
        id: uniqueId(),
        href: "/landingpage",
      },
    ],
  },

  {
    id: uniqueId(),
    title: "sidebar.nfAdmin",
    icon: "solar:shield-user-line-duotone",
    href: "",
    children: [
      {
        id: uniqueId(),
        title: "sidebar.users",
        icon: "solar:users-group-rounded-line-duotone",
        href: "/admin/users",
      },
      {
        id: uniqueId(),
        title: "sidebar.roles",
        icon: "solar:shield-user-line-duotone",
        href: "/admin/roles",
      },
      {
        id: uniqueId(),
        title: "sidebar.roomsAndSuites",
        icon: "solar:sofa-2-line-duotone",
        href: "/admin/rooms",
      },
      {
        id: uniqueId(),
        title: "sidebar.complaints",
        icon: "solar:chat-round-dots-line-duotone",
        href: "/admin/complaints",
      },
    ],
  },

  {
    id: uniqueId(),
    title: "sidebar.reception",
    icon: "solar:users-group-rounded-line-duotone",
    href: "",
    children: [
      {
        id: uniqueId(),
        title: "sidebar.patients",
        icon: "solar:users-group-rounded-line-duotone",
        href: "/reception/patients",
      },
      {
        id: uniqueId(),
        title: "sidebar.reEvaluationAppointments",
        icon: "solar:calendar-mark-line-duotone",
        href: "/reception/re-evaluation",
      },
      {
        id: uniqueId(),
        title: "sidebar.dailyRevenues",
        icon: "solar:dollar-minimalistic-line-duotone",
        href: "/reception/daily-revenue",
      },
      {
        id: uniqueId(),
        title: "sidebar.receipts",
        icon: "solar:document-text-line-duotone",
        href: "/reception/receipts",
      },
      {
        id: uniqueId(),
        title: "sidebar.custody",
        icon: "solar:wallet-money-line-duotone",
        href: "/reception/custody",
      },
      {
        id: uniqueId(),
        title: "sidebar.patientBalance",
        icon: "solar:user-id-line-duotone",
        href: "/reception/patient-balance",
      },
      {
        id: uniqueId(),
        title: "sidebar.inventory",
        icon: "solar:box-minimalistic-line-duotone",
        href: "/reception/inventory",
      },
      {
        id: uniqueId(),
        title: "sidebar.doctorShifts",
        icon: "solar:calendar-date-line-duotone",
        href: "/reception/doctor-shifts",
      },
    ],
  },

  {
    id: uniqueId(),
    title: "sidebar.doctor",
    icon: "solar:stethoscope-line-duotone",
    href: "",
    children: [
      {
        id: uniqueId(),
        title: "sidebar.doctorDailyCases",
        icon: "solar:clipboard-list-line-duotone",
        href: "/doctor/daily-cases",
      },
      {
        id: uniqueId(),
        title: "sidebar.doctorReEvaluation",
        icon: "solar:document-text-line-duotone",
        href: "/doctor/re-evaluation",
      },
    ],
  },

  {
    id: uniqueId(),
    title: "sidebar.apps",
    icon: "solar:widget-line-duotone",
    href: "",
    children: [
      {
        id: uniqueId(),
        title: "AI",
        icon: "solar:star-circle-linear",
        href: "",
        children: [
          {
            id: uniqueId(),
            title: "Chat",
            href: "/apps/chat-ai",
          },
          {
            id: uniqueId(),
            title: "Image",
            href: "/apps/image-ai",
          },
        ],
      },
      {
        id: uniqueId(),
        title: "Contacts",
        icon: "solar:phone-line-duotone",
        href: "/apps/contacts",
      },
      {
        id: uniqueId(),
        title: "Chats",
        icon: "solar:chat-round-line-line-duotone",
        href: "/apps/chats",
      },
      {
        id: uniqueId(),
        title: "Notes",
        icon: "solar:document-text-line-duotone",
        href: "/apps/notes",
      },
      {
        id: uniqueId(),
        title: "Calendar",
        icon: "solar:calendar-mark-line-duotone",
        href: "/apps/calendar",
      },
      {
        id: uniqueId(),
        title: "Email",
        icon: "solar:letter-line-duotone",
        href: "/apps/email",
      },
      {
        id: uniqueId(),
        title: "Tickets",
        icon: "solar:ticker-star-outline",
        href: "/apps/tickets",
      },
      {
        id: uniqueId(),
        title: "Kanban",
        icon: "solar:notebook-linear",
        href: "/apps/kanban",
      },
      {
        id: uniqueId(),
        title: "User Profile",
        icon: "solar:shield-user-outline",
        href: "",
        children: [
          {
            id: uniqueId(),
            title: "Profile",
            href: "/apps/user-profile/profile",
          },
          {
            id: uniqueId(),
            title: "Followers",
            href: "/apps/user-profile/followers",
          },
          {
            id: uniqueId(),
            title: "Friends",
            href: "/apps/user-profile/friends",
          },
          {
            id: uniqueId(),
            title: "Gallery",
            href: "/apps/user-profile/gallery",
          },
        ],
      },
      {
        id: uniqueId(),
        title: "Ecommerce",
        icon: "solar:document-text-line-duotone",
        href: "",
        children: [
          {
            id: uniqueId(),
            title: "Shop",
            href: "/apps/ecommerce/shop",
          },
          {
            id: uniqueId(),
            title: "Details",
            href: "/apps/ecommerce/detail/3",
          },
          {
            id: uniqueId(),
            title: "List",
            href: "/apps/ecommerce/list",
          },
          {
            id: uniqueId(),
            title: "Checkout",
            href: "/apps/ecommerce/checkout",
          },
          {
            id: uniqueId(),
            title: "Add Product",
            href: "/apps/ecommerce/addproduct",
          },
          {
            id: uniqueId(),
            title: "Edit Product",
            href: "/apps/ecommerce/editproduct",
          },
        ],
      },
      {
        title: "Invoice",
        id: uniqueId(),
        icon: "solar:bill-check-outline",
        href: "",
        children: [
          {
            id: uniqueId(),
            title: "List",
            href: "/apps/invoice/list",
          },
          {
            id: uniqueId(),
            title: "Details",
            href: "/apps/invoice/detail/PineappleInc",
          },
          {
            id: uniqueId(),
            title: "Create",
            href: "/apps/invoice/create",
          },
          {
            id: uniqueId(),
            title: "Edit",
            href: "/apps/invoice/edit/PineappleInc",
          },
        ],
      },
      {
        id: uniqueId(),
        title: "Blogs",
        icon: "solar:widget-add-line-duotone",
        href: "",
        children: [
          {
            id: uniqueId(),
            title: "Blog Post",
            href: "/apps/blog/post",
          },
          {
            id: uniqueId(),
            title: "Blog Detail",
            href: "/apps/blog/detail/streaming-video-way-before-it-was-cool-go-dark-tomorrow",
          },
        ],
      },
    ],
  },
  {
    id: uniqueId(),
    title: "Headless UI",
    column: 4,
    icon: "solar:text-underline-cross-broken",
    href: "",
    children: [
      {
        title: "Dropdown",
        icon: "solar:round-alt-arrow-down-outline",
        id: uniqueId(),
        href: "/headless-ui/dropdown",
      },
      {
        title: "Disclosure",
        icon: "solar:accumulator-broken",
        id: uniqueId(),
        href: "/headless-ui/disclosure",
      },
      {
        title: "Dialog",
        icon: "solar:smartphone-update-line-duotone",
        id: uniqueId(),
        href: "/headless-ui/dialog",
      },
      {
        title: "Popover",
        icon: "solar:airbuds-case-charge-line-duotone",
        id: uniqueId(),
        href: "/headless-ui/popover",
      },
      {
        title: "Tabs",
        icon: "solar:clapperboard-text-linear",
        id: uniqueId(),
        href: "/headless-ui/tabs",
      },
      {
        title: "Transition",
        icon: "solar:round-transfer-horizontal-line-duotone",
        id: uniqueId(),
        href: "/headless-ui/transition",
      },

      {
        id: uniqueId(),
        title: "Buttons",
        icon: "solar:adhesive-plaster-outline",
        href: "/headless-form/buttons",
      },
      {
        id: uniqueId(),
        title: "Checkbox",
        icon: "solar:check-circle-linear",
        href: "/headless-form/checkbox",
      },
      {
        id: uniqueId(),
        title: "Combobox",
        icon: "solar:archive-down-minimlistic-broken",
        href: "/headless-form/combobox",
      },
      {
        id: uniqueId(),
        title: "Fieldset",
        icon: "solar:password-minimalistic-input-outline",
        href: "/headless-form/fieldset",
      },
      {
        id: uniqueId(),
        title: "Input",
        icon: "solar:text-italic-circle-linear",
        href: "/headless-form/input",
      },
      {
        id: uniqueId(),
        title: "Listbox",
        icon: "solar:list-check-linear",
        href: "/headless-form/listbox",
      },
      {
        id: uniqueId(),
        title: "Radio Group",
        icon: "solar:round-graph-linear",
        href: "/headless-form/radiogroup",
      },
      {
        id: uniqueId(),
        title: "Select",
        icon: "solar:minimize-square-3-outline",
        href: "/headless-form/select",
      },
      {
        id: uniqueId(),
        title: "Switch",
        icon: "solar:branching-paths-down-outline",
        href: "/headless-form/switch",
      },
      {
        id: uniqueId(),
        title: "Textarea",
        icon: "solar:text-square-2-linear",
        href: "/headless-form/textarea",
      },
    ],
  },

  {
    id: uniqueId(),
    title: "Shadcn UI",
    column: 4,
    icon: "solar:command-broken",
    href: "/shadcn/",
    children: [
      {
        title: "Accordion",
        icon: "solar:round-alt-arrow-down-outline",
        id: uniqueId(),
        href: "/shadcn-ui/accordion",
      },
      {
        id: uniqueId(),
        title: "Badge",
        icon: "solar:tag-horizontal-line-duotone",
        href: "/shadcn-ui/badge",
      },
      {
        id: uniqueId(),
        title: "Button",
        icon: "solar:airbuds-case-minimalistic-line-duotone",
        href: "/shadcn-ui/buttons",
      },
      {
        id: uniqueId(),
        title: "Dropdowns",
        icon: "solar:airbuds-case-line-duotone",
        href: "/shadcn-ui/dropdown",
      },
      {
        id: uniqueId(),
        title: "Dialogs",
        icon: "solar:bolt-line-duotone",
        href: "/shadcn-ui/dialogs",
      },
      {
        id: uniqueId(),
        title: "Tab",
        icon: "solar:box-minimalistic-line-duotone",
        href: "/shadcn-ui/tab",
      },
      {
        id: uniqueId(),
        title: "Tooltip",
        icon: "solar:feed-line-duotone",
        href: "/shadcn-ui/tooltip",
      },
      {
        id: uniqueId(),
        title: "Alert",
        icon: "solar:flag-line-duotone",
        href: "/shadcn-ui/alert",
      },
      {
        id: uniqueId(),
        title: "Progressbar",
        icon: "solar:programming-line-duotone",
        href: "/shadcn-ui/progressbar",
      },
      {
        id: uniqueId(),
        title: "Breadcrumbs",
        icon: "solar:slider-minimalistic-horizontal-line-duotone",
        href: "/shadcn-ui/breadcrumb",
      },
      {
        id: uniqueId(),
        title: "Drawer",
        icon: "solar:laptop-minimalistic-line-duotone",
        href: "/shadcn-ui/drawer",
      },
      {
        id: uniqueId(),
        title: "Carousel",
        icon: "solar:align-horizonta-spacing-line-duotone",
        href: "/shadcn-ui/carousel",
      },
      {
        id: uniqueId(),
        title: "Skeleton",
        icon: "solar:soundwave-bold-duotone",
        href: "/shadcn-ui/skeleton",
      },
      {
        id: uniqueId(),
        title: "Avatar",
        icon: "solar:user-line-duotone",
        href: "/shadcn-ui/avatar",
      },
      {
        id: uniqueId(),
        title: "Card",
        icon: "solar:card-line-duotone",
        href: "/shadcn-ui/card",
      },
      {
        id: uniqueId(),
        title: "Datepicker",
        icon: "solar:calendar-search-linear",
        href: "/shadcn-ui/datepicker",
      },
      {
        id: uniqueId(),
        title: "Combobox",
        icon: "solar:wad-of-money-outline",
        href: "/shadcn-ui/combobox",
      },
      {
        id: uniqueId(),
        title: "Collapsible",
        icon: "solar:list-up-minimalistic-bold-duotone",
        href: "/shadcn-ui/collapsible",
      },
      {
        id: uniqueId(),
        title: "Command",
        icon: "solar:command-outline",
        href: "/shadcn-ui/command",
      },
      {
        id: uniqueId(),
        title: "Toast",
        icon: "solar:notification-unread-broken",
        href: "/shadcn-ui/toast",
      },
      {
        id: uniqueId(),
        title: "Input",
        icon: "solar:text-circle-linear",
        href: "/shadcn-form/input",
      },
      {
        id: uniqueId(),
        title: "Select",
        icon: "solar:round-alt-arrow-down-outline",
        href: "/shadcn-form/select",
      },
      {
        id: uniqueId(),
        title: "Checkbox",
        icon: "solar:shield-check-linear",
        href: "/shadcn-form/checkbox",
      },
      {
        id: uniqueId(),
        title: "Radio",
        icon: "solar:record-linear",
        href: "/shadcn-form/radio",
      },
    ],
  },

  {
    id: uniqueId(),
    title: "Charts",
    column: 4,
    icon: "solar:chart-line-duotone",
    children: [
      {
        title: "Line Chart",
        icon: "solar:chart-square-line-duotone",
        id: uniqueId(),
        href: "/charts/apex-charts/line",
      },
      {
        title: "Area Chart",
        icon: "solar:graph-new-broken",
        id: uniqueId(),
        href: "/charts/apex-charts/area",
      },
      {
        title: "Gradient Chart",
        icon: "solar:round-graph-outline",
        id: uniqueId(),
        href: "/charts/apex-charts/gradient",
      },
      {
        title: "Candlestick",
        icon: "solar:chandelier-outline",
        id: uniqueId(),
        href: "/charts/apex-charts/candlestick",
      },
      {
        title: "Column",
        icon: "solar:chart-2-bold-duotone",
        id: uniqueId(),
        href: "/charts/apex-charts/column",
      },
      {
        title: "Doughnut & Pie",
        icon: "solar:pie-chart-2-linear",
        id: uniqueId(),
        href: "/charts/apex-charts/doughnut",
      },
      {
        title: "Radialbar & Radar",
        icon: "solar:graph-line-duotone",
        id: uniqueId(),
        href: "/charts/apex-charts/radialbar",
      },
      {
        id: uniqueId(),
        title: "Shadcn Charts",
        icon: "solar:chart-square-line-duotone",
        children: [
          {
            title: "Line Chart",
            id: uniqueId(),
            href: "/charts/shadcn/line",
          },
          {
            title: "Area Chart",
            id: uniqueId(),
            href: "/charts/shadcn/area",
          },
          {
            title: "Radar Chart",
            id: uniqueId(),
            href: "/charts/shadcn/radar",
          },
          {
            title: "Bar Chart",
            id: uniqueId(),
            href: "/charts/shadcn/bar",
          },
          {
            title: "Doughnut & Pie",
            id: uniqueId(),
            href: "/charts/shadcn/pie",
          },
          {
            title: "Radialbar & Radar",
            id: uniqueId(),
            href: "/charts/shadcn/radial",
          },
        ],
      },
    ]
  },

  {
    id: uniqueId(),
    title: "Pages",
    icon: "solar:book-outline",
    href: "",
    children: [
      {
        title: "Account Setting",
        icon: "solar:settings-minimalistic-line-duotone",
        id: uniqueId(),
        href: "/theme-pages/account-settings",
      },
      {
        title: "FAQ",
        icon: "solar:question-circle-line-duotone",
        id: uniqueId(),
        href: "/theme-pages/faq",
      },
      {
        title: "Pricing",
        icon: "solar:dollar-minimalistic-linear",
        id: uniqueId(),
        href: "/theme-pages/pricing",
      },
      {
        title: "Roll Base Access",
        icon: "solar:accessibility-broken",
        id: uniqueId(),
        href: "/theme-pages/casl",
      },
      {
        id: uniqueId(),
        title: "Widgets",
        icon: "solar:adhesive-plaster-outline",
        href: "/widgets/cards",
        children: [
          {
            id: uniqueId(),
            title: "Cards",
            href: "/widgets/cards",
          },
          {
            id: uniqueId(),
            title: "Banners",
            href: "/widgets/banners",
          },
          {
            id: uniqueId(),
            title: "Charts",
            href: "/widgets/charts",
          },
        ],
      },
      {
        id: uniqueId(),
        title: "Auth",
        icon: "solar:lock-password-linear",
        href: "",
        children: [
          {
            id: uniqueId(),
            title: "Login",
            icon: "solar:key-square-line-duotone",
            href: "",
            children: [
              {
                id: uniqueId(),
                title: "Side Login",

                href: "/auth/auth1/login",
              },
              {
                id: uniqueId(),
                title: "Boxed Login",

                href: "/auth/auth2/login",
              },
            ],
          },
          {
            id: uniqueId(),
            title: "Register",
            icon: "solar:user-check-rounded-broken",
            href: "",
            children: [
              {
                id: uniqueId(),
                title: "Side Register",

                href: "/auth/auth1/register",
              },
              {
                id: uniqueId(),
                title: "Boxed Register",

                href: "/auth/auth2/register",
              },
            ],
          },
          {
            id: uniqueId(),
            title: "Forgot Password",
            icon: "solar:shield-cross-broken",
            href: "",
            children: [
              {
                id: uniqueId(),
                title: "Side Forgot Pwd",

                href: "/auth/auth1/forgot-password",
              },
              {
                id: uniqueId(),
                title: "Boxed Forgot Pwd",

                href: "/auth/auth2/forgot-password",
              },
            ],
          },
          {
            id: uniqueId(),
            title: "Two Steps",
            icon: "solar:password-minimalistic-input-outline",
            href: "",
            children: [
              {
                id: uniqueId(),
                title: "Side Two Steps",

                href: "/auth/auth1/two-steps",
              },
              {
                id: uniqueId(),
                title: "Boxed Two Steps",

                href: "/auth/auth2/two-steps",
              },
            ],
          },
          {
            id: uniqueId(),
            title: "Others",
            icon: "solar:folder-error-linear",
            href: "",
            children: [
              {
                id: uniqueId(),
                title: "Error",
                href: "/auth/error",
              },
              {
                id: uniqueId(),
                title: "Maintenance",
                href: "/auth/maintenance",
              },
            ],
          },
        ],
      },
      {
        id: uniqueId(),
        title: "Icons",
        icon: "solar:adhesive-plaster-outline",
        href: "",
        children: [
          {
            id: uniqueId(),
            title: "Solar Icons",
            href: "/icons/solar",
          },
          {
            id: uniqueId(),
            title: "Tabler Icons",
            href: "/icons/tabler",
          },
        ],
      },
      {
        id: uniqueId(),
        title: "Charts",
        icon: "solar:chart-2-outline",
        href: "",
        children: [
          {
            title: "Line Chart",
            icon: "solar:chart-square-line-duotone",
            id: uniqueId(),
            href: "/charts/line",
          },
          {
            title: "Area Chart",
            icon: "solar:graph-new-broken",
            id: uniqueId(),
            href: "/charts/area",
          },
          {
            title: "Gradient Chart",
            icon: "solar:round-graph-outline",
            id: uniqueId(),
            href: "/charts/gradient",
          },
          {
            title: "Candlestick",
            icon: "solar:chandelier-outline",
            id: uniqueId(),
            href: "/charts/candlestick",
          },
          {
            title: "Column",
            icon: "solar:chart-2-bold-duotone",
            id: uniqueId(),
            href: "/charts/column",
          },
          {
            title: "Doughnut & Pie",
            icon: "solar:pie-chart-2-linear",
            id: uniqueId(),
            href: "/charts/doughnut",
          },
          {
            title: "Radialbar & Radar",
            icon: "solar:graph-line-duotone",
            id: uniqueId(),
            href: "/charts/radialbar",
          },
        ],
      },

    ],
  },
  {
    id: uniqueId(),
    title: "Forms",
    icon: "solar:file-text-linear",
    href: "",
    children: [
      {
        id: uniqueId(),
        title: "Forms Elements",
        icon: "solar:text-selection-line-duotone",
        href: "/forms/form-elements",
      },
      {
        id: uniqueId(),
        title: "Forms Layouts",
        icon: "solar:document-text-outline",
        href: "/forms/form-layouts",
      },
      {
        id: uniqueId(),
        title: "Forms Horizontal",
        icon: "solar:slider-horizontal-line-duotone",
        href: "/forms/form-horizontal",
      },
      {
        id: uniqueId(),
        title: "Forms Vertical",
        icon: "solar:slider-vertical-line-duotone",
        href: "/forms/form-vertical",
      },
      {
        id: uniqueId(),
        title: "Forms Custom",
        icon: "solar:document-text-outline",
        href: "/forms/form-custom",
      },
      {
        id: uniqueId(),
        title: "Form Validation",
        icon: "solar:bill-check-linear",
        href: "/forms/form-validation",
      },
      {
        id: uniqueId(),
        title: "Form Examples",
        icon: "solar:document-text-outline",
        href: "/forms/form-examples",
      },
      {
        id: uniqueId(),
        title: "Repeater Form",
        icon: "solar:slider-horizontal-line-duotone",
        href: "/forms/form-repeater",
      },
      {
        id: uniqueId(),
        title: "Form Wizard",
        icon: "solar:text-selection-line-duotone",
        href: "/forms/form-wizard",
      },
      {
        id: uniqueId(),
        title: "Form Addons",
        icon: "solar:calendar-add-broken",
        href: "",
        children: [
          {
            id: uniqueId(),
            title: "Select2",
            href: "/forms/form-select2",
          },
          {
            id: uniqueId(),
            title: "Autocomplete",
            href: "/forms/form-autocomplete",
          },
          {
            id: uniqueId(),
            title: "Dropzone",
            href: "/forms/form-dropzone",
          },
        ]
      }
    ],
  },


  {
    id: uniqueId(),
    title: "Tables",
    icon: "solar:tuning-square-2-line-duotone",
    href: "",
    children: [
      {
        title: "Basic Tables",
        icon: "solar:tablet-line-duotone",
        id: uniqueId(),
        href: "/shadcn-tables/basic",
      },
      {
        title: "Striped Rows Table",
        icon: "solar:tablet-line-duotone",
        id: uniqueId(),
        href: "/shadcn-tables/striped-row",
      },
      {
        title: "Hover Table",
        icon: "solar:tablet-line-duotone",
        id: uniqueId(),
        href: "/shadcn-tables/hover",
      },
      {
        title: "Checkbox Table",
        icon: "solar:tablet-line-duotone",
        id: uniqueId(),
        href: "/shadcn-tables/checkbox",
      },
      {
        id: uniqueId(),
        title: "React Tables",
        icon: "solar:calendar-add-broken",
        href: "",
        children: [
          {
            id: uniqueId(),
            title: "Basic",
            href: "/react-tables/basic",
          },
          {
            id: uniqueId(),
            title: "Dense",
            href: "/react-tables/dense",
          },
          {
            id: uniqueId(),
            title: "Sorting",
            href: "/react-tables/sorting",
          },
          {
            id: uniqueId(),
            title: "Filtering",
            href: "/react-tables/filtering",
          },
          {
            id: uniqueId(),
            title: "Pagination",
            href: "/react-tables/pagination",
          },
          {
            id: uniqueId(),
            title: "Row Selection",
            href: "/react-tables/row-selection",
          },
          {
            id: uniqueId(),
            title: "Column Visibility",
            href: "/react-tables/column-visibility",
          },
          {
            id: uniqueId(),
            title: "Editable",
            href: "/react-tables/editable",
          },
          {
            id: uniqueId(),
            title: "Sticky",
            href: "/react-tables/sticky",
          },
          {
            id: uniqueId(),
            title: "Drag & Drop",
            href: "/react-tables/drag-drop",
          },
          {
            id: uniqueId(),
            title: "Empty",
            href: "/react-tables/empty",
          },
          {
            id: uniqueId(),
            title: "Expanding",
            href: "/react-tables/expanding",
          },
        ],
      },
    ],
  },
];
export default Menuitems;

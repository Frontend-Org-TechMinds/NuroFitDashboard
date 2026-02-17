import { useState } from "react";
import CardBox from "../../shared/CardBox";

import { Icon } from "@iconify/react";

import product1 from "/src/assets/images/products/dash-prd-1.jpg";
import product2 from "/src/assets/images/products/dash-prd-2.jpg";
import product3 from "/src/assets/images/products/dash-prd-3.jpg";
import product4 from "/src/assets/images/products/dash-prd-4.jpg";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "src/components/ui/select";
import { ScrollArea } from "src/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "src/components/ui/table";
import { Badge } from "src/components/ui/badge";

const RevenueByProduct = () => {
  const dropdownItems = ["Sep 2024", "Oct 2024", "Nov 2024"];

  // Custom Tab
  const [activeTab, setActiveTab] = useState("App");

  const ProductTableData = [
    {
      img: product1,
      project: "Minecraf App",
      name: "Jason Roy",
      progrsss: "73.2%",
      statuscolor: "bg-warning/20",
      statustextcolor: "text-warning",
      statustext: "Medium",
      money: "$3.5K",
    },
    {
      img: product2,
      project: "Web App Project",
      name: "Mathew Flintoff",
      progrsss: "73.2%",
      statuscolor: "bg-secondary/20",
      statustextcolor: "text-secondary",
      statustext: "Very High",
      money: "$24.5K",
    },
    {
      img: product3,
      project: "Modernize Dashboard",
      name: "Anil Kumar",
      progrsss: "73.2%",
      statuscolor: "bg-success/20",
      statustextcolor: "text-success",
      statustext: "Low",
      money: "$12.8K",
    },
    {
      img: product4,
      project: "Dashboard Co",
      name: "George Cruize",
      progrsss: "73.2%",
      statuscolor: "bg-red-200",
      statustextcolor: "text-red-600",
      statustext: "High",
      money: "$2.4K",
    },
  ];

  const ProductTableData2 = [
    ProductTableData[1],
    ProductTableData[2],
    ProductTableData[0],
    ProductTableData[3],
  ];

  const tabs = [
    { id: "App", label: "App", icon: "solar:widget-linear" },
    { id: "Mobile", label: "Mobile", icon: "solar:smartphone-line-duotone" },
    { id: "SasS", label: "SasS", icon: "solar:calculator-linear" },
    { id: "Others", label: "Others", icon: "solar:folder-open-outline" },
  ];

  const activeData =
    activeTab === "App" || activeTab === "SasS"
      ? ProductTableData
      : ProductTableData2;

  return (
    <CardBox className="pb-3 h-full flex flex-col justify-between">
      <div className="sm:flex justify-between align-baseline">
        <h5 className="card-title">Revenue by Product</h5>

        {/* SHADCN SELECT */}
        <Select>
          <SelectTrigger className="form-control select-md w-fit sm:my-0 my-4">
            <SelectValue placeholder={dropdownItems[0]} />
          </SelectTrigger>
          <SelectContent>
            {dropdownItems.map((item, index) => (
              <SelectItem key={index} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* TABS */}
      <ScrollArea className="overflow-x-auto">
        <div className="flex gap-4">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 px-6 rounded-tw cursor-pointer text-sm font-semibold flex gap-2 items-center
                bg-muted dark:bg-dark hover:bg-lightprimary dark:hover:bg-lightprimary
                ${
                  activeTab === tab.id
                    ? "text-white bg-primary dark:bg-primary hover:bg-primaryemphasis"
                    : "text-dark dark:text-white"
                }`}
            >
              <Icon
                icon={tab.icon}
                height={16}
                className={activeTab === tab.id ? "opacity-100" : "opacity-50"}
              />
              {tab.label}
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="border-b border-bordergray dark:border-darkborder">
            <TableRow>
              <TableHead className="ps-0 text-sm font-normal">Assigned</TableHead>
              <TableHead className="text-sm font-normal">Progress</TableHead>
              <TableHead className="text-sm font-normal">Priority</TableHead>
              <TableHead className="text-sm font-normal">Budget</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-bordergray dark:divide-darkborder">
            {activeData.map((item, index) => (
              <TableRow key={index}>
                <TableCell className="ps-0">
                  <div className="flex gap-3 items-center">
                    <img
                      src={item.img}
                      alt="icon"
                      className="h-12 w-12 rounded-tw"
                    />
                    <div className="truncate line-clamp-2 max-w-56">
                      <h6 className="text-sm">{item.project}</h6>
                      <p>{item.name}</p>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  <p className="text-sm">{item.progrsss}</p>
                </TableCell>

                <TableCell>
                  <Badge
                    className={`${item.statuscolor} ${item.statustextcolor}`}
                  >
                    {item.statustext}
                  </Badge>
                </TableCell>

                <TableCell>
                  <p className="text-sm">{item.money}</p>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </CardBox>
  );
};

export default RevenueByProduct;

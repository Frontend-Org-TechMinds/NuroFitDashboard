import { useContext } from "react";
import { TbDotsVertical } from "react-icons/tb";
import { format } from "date-fns";
import { Icon } from "@iconify/react";
import { UserDataContext } from "src/context/UserDataContext";
import CardBox from "src/components/shared/CardBox";
import React from "react";
import { Badge } from "src/components/ui/badge";
import { Input } from "src/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "src/components/ui/popover";

const PortfolioCards = () => {
  const { gallery }: any = useContext(UserDataContext);
  const [search, setSearchLocal] = React.useState("");

  const filterPhotos = (photos: any[], cSearch: string) => {
    if (photos)
      return photos.filter((t: { name: string }) =>
        t.name.toLowerCase().includes(cSearch.toLowerCase())
      );
    return photos;
  };

  const getPhotos = filterPhotos(gallery, search);

  return (
    <>
      <div className="md:flex justify-between mb-6">
        <h5 className="text-2xl flex gap-3 items-center sm:my-0 my-4">
          Portfolio <Badge>{getPhotos.length}</Badge>
        </h5>

        <div className="w-full md:w-64">
          <div className="relative">
            <Icon
              icon="solar:magnifer-line-duotone"
              height={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-ld"
            />
            <Input
              type="text"
              placeholder="Search Gallery"
              className="pl-10"
              onChange={(e) => setSearchLocal(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-[30px]">
        {getPhotos.map((photo) => {
          return (
            <div
              className="lg:col-span-4 md:col-span-4 sm:col-span-6 col-span-12"
              key={photo.id}
            >
              <CardBox className="overflow-hidden p-0 card-hover">
                <div className="h-[220px] overflow-hidden">
                  <img
                    src={photo.cover}
                    height={220}
                    width={500}
                    alt="gallery"
                    className="object-center object-cover h-full"
                  />
                </div>

                <div className="pt-4 p-6 flex">
                  <div>
                    <h6 className="text-sm">{photo.name}.jpg</h6>
                    <p className="text-xs font-medium text-bodytext">
                      {format(new Date(photo.time), "E, MMM d, yyyy")}
                    </p>
                  </div>

                  <div className="ms-auto">
                    <Popover>
                      <PopoverTrigger asChild>
                        <span className="h-9 w-9 text-bodytext flex justify-center items-center rounded-full hover:bg-lightprimary hover:text-primary cursor-pointer">
                          <TbDotsVertical size={22} className="text-ld" />
                        </span>
                      </PopoverTrigger>

                      <PopoverContent className="w-40 p-2">
                        <div className="cursor-pointer text-sm text-ld hover:bg-accent rounded-md px-2 py-1">
                          {photo.name}.jpg
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </CardBox>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default PortfolioCards;

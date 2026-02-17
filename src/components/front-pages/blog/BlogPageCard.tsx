import { format } from "date-fns";
import { GoDot } from "react-icons/go";
import { Icon } from "@iconify/react";
import { BlogPostType } from "src/types/apps/blog";
import CardBox from "src/components/shared/CardBox";
import { Link } from "react-router";
import { Badge } from "src/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "src/components/ui/tooltip";
import { Avatar, AvatarFallback, AvatarImage } from "src/components/ui/avatar";

interface Btype {
  post: BlogPostType;
  index?: number;
}

const BlogPageCard = ({ post }: Btype) => {
  const { coverImg, title, view, comments, category, author, createdAt }: any = post;

  const linkTo = title
    .toLowerCase()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "");

  return (
    <>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <CardBox className="p-0 overflow-hidden group card-hover">
          <div className="relative">
            <Link to={`/frontend-pages/blog/detail/${linkTo}`}>
              <div className="overflow-hidden h-60">
                <img
                  src={coverImg}
                  alt="MatDash"
                  height={240}
                  width={500}
                  className="w-full"
                />
              </div>

              <Badge variant={"white"} className="absolute bottom-8 end-6">2 min Read</Badge>
            </Link>

            <div className="flex justify-between items-center -mt-6 px-6">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Avatar className="cursor-pointer">
                      <AvatarImage src={author?.avatar} alt={author?.name} />
                      <AvatarFallback>
                        {author?.name?.charAt(0) || "A"}
                      </AvatarFallback>
                    </Avatar>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{author?.name}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>

          <div className="px-6 pb-6">
            <Badge variant="muted" className="mt-3">
              {category}
            </Badge>

            <h5 className="text-xl py-6 group-hover:text-primary">
              <Link
                to={`/frontend-pages/blog/detail/${linkTo}`}
                className="line-clamp-2"
              >
                {title}
              </Link>
            </h5>

            <div className="flex gap-3">
              <div className="flex gap-2 items-center text-darklink dark:text-bodytext text-[15px]">
                <Icon icon="solar:eye-outline" height="18" /> {view}
              </div>

              <div className="flex gap-2 items-center text-darklink dark:text-bodytext text-[15px]">
                <Icon icon="solar:chat-line-outline" height="18" />{" "}
                {comments?.length}
              </div>

              <div className="ms-auto flex gap-2 items-center text-darklink dark:text-bodytext text-[15px]">
                <GoDot size="16" />
                <small>{format(new Date(createdAt), "E, MMM d")}</small>
              </div>
            </div>
          </div>
        </CardBox>
      </div>
    </>
  );
};

export default BlogPageCard;

import React from "react";
import { Calendar as BigCalendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import Events from "./EventData";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { TbCheck } from "react-icons/tb";
import CardBox from "../../shared/CardBox";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "src/components/ui/dialog";

import { Label } from "src/components/ui/label";
import { Input } from "src/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "src/components/ui/popover";
import { Button } from "src/components/ui/button";

// ⭐ IMPORTANT: SHADCN CALENDAR IMPORT
import { Calendar as ShadcnCalendar } from "src/components/ui/calendar";

moment.locale("en-GB");
const localizer = momentLocalizer(moment);

type EvType = {
  title: string;
  allDay?: boolean;
  start?: Date;
  end?: Date;
  color?: string;
};

const CalendarApp = () => {
  const [calevents, setCalEvents] = React.useState<any>(Events);
  const [open, setOpen] = React.useState<boolean>(false);
  const [title, setTitle] = React.useState<string>("");
  const [slot, setSlot] = React.useState<EvType>();
  const [start, setStart] = React.useState<any | null>();
  const [end, setEnd] = React.useState<any | null>();
  const [color, setColor] = React.useState<string>("primary");
  const [update, setUpdate] = React.useState<EvType | undefined | any>();

  console.log(slot);
  

  const ColorVariation = [
    { id: 1, eColor: "primary", value: "primary" },
    { id: 2, eColor: "success", value: "green" },
    { id: 3, eColor: "error", value: "red" },
    { id: 4, eColor: "secondary", value: "default" },
    { id: 5, eColor: "warning", value: "warning" },
  ];

  const addNewEventAlert = (slotInfo: EvType) => {
    setOpen(true);
    setSlot(slotInfo);
    setStart(slotInfo.start);
    setEnd(slotInfo.end);
  };

  const editEvent = (event: any) => {
    setOpen(true);
    const newEditEvent = calevents.find((elem: EvType) => elem.title === event.title);
    setColor(event.color);
    setTitle(newEditEvent.title);
    setColor(newEditEvent.color);
    setStart(newEditEvent.start);
    setEnd(newEditEvent.end);
    setUpdate(event);
  };

  const updateEvent = (e: any) => {
    e.preventDefault();
    setCalEvents(
      calevents.map((elem: EvType) => {
        if (elem.title === update.title) {
          return { ...elem, title, start, end, color };
        }
        return elem;
      })
    );
    setOpen(false);
    setTitle("");
    setColor("");
    setStart("");
    setEnd("");
    setUpdate(null);
  };

  const inputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) =>
    setTitle(e.target.value);

  const selectinputChangeHandler = (id: string) => setColor(id);

  const submitHandler = (e: React.ChangeEvent<any>) => {
    e.preventDefault();
    const newEvents = calevents;
    newEvents.push({
      title,
      start,
      end,
      color,
    });
    setOpen(false);
    e.target.reset();
    setCalEvents(newEvents);
    setTitle("");
    setStart(new Date());
    setEnd(new Date());
  };

  const deleteHandler = (event: EvType) => {
    const updatecalEvents = calevents.filter(
      (ind: EvType) => ind.title !== event.title
    );
    setCalEvents(updatecalEvents);
  };

  const handleClose = () => {
    setOpen(false);
    setTitle("");
    setStart(new Date());
    setEnd(new Date());
    setUpdate(null);
  };

  const eventColors = (event: EvType) => {
    if (event.color) {
      return { className: `event-${event.color}` };
    }
    return { className: `event-default` };
  };

  const handleStartChange = (newValue: any) => {
    setStart(newValue);
  };

  const handleEndChange = (newValue: any) => {
    setEnd(newValue);
  };

  return (
    <>
      <CardBox>
        <BigCalendar
          selectable
          events={calevents}
          defaultView="month"
          scrollToTime={new Date(1970, 1, 1, 6)}
          defaultDate={new Date()}
          localizer={localizer}
          onSelectEvent={(event) => editEvent(event)}
          onSelectSlot={(slotInfo: any) => addNewEventAlert(slotInfo)}
          eventPropGetter={(event: any) => eventColors(event)}
          className="min-h-[900px] text-bodytext"
        />
      </CardBox>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <form onSubmit={update ? updateEvent : submitHandler}>
            <DialogHeader>
              <DialogTitle>{update ? "Update Event" : "Add Event"}</DialogTitle>
              <DialogDescription>
                {update
                  ? "Change title & color and press update."
                  : "Fill event details and press add."}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="event">Event Title</Label>
                <Input id="event" value={title} onChange={inputChangeHandler} />
              </div>

              <div>
                <Label>Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start">
                      {start ? start.toLocaleDateString() : "Pick start date"}
                    </Button>
                  </PopoverTrigger>

                  <PopoverContent className="p-0">
                    <ShadcnCalendar
                      mode="single"
                      selected={start}
                      onSelect={handleStartChange}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* 🌟 END DATE PICKER */}
              <div>
                <Label>End Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start">
                      {end ? end.toLocaleDateString() : "Pick end date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="p-0">
                    <ShadcnCalendar
                      mode="single"
                      selected={end}
                      onSelect={handleEndChange}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* COLOR PICKER */}
              <h6 className="font-medium">Select Event Color</h6>
              <div className="flex gap-2">
                {ColorVariation.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => selectinputChangeHandler(m.value)}
                    className={`h-6 w-6 rounded-full cursor-pointer bg-${m.eColor} flex items-center justify-center`}
                  >
                    {m.value === color && <TbCheck className="text-white" />}
                  </div>
                ))}
              </div>
            </div>

            <DialogFooter>
              {update && (
                <Button
                  variant="destructive"
                  onClick={() => deleteHandler(update)}
                >
                  Delete
                </Button>
              )}

              <Button type="submit">
                {update ? "Update Event" : "Add Event"}
              </Button>

              <Button variant="secondary" onClick={handleClose}>
                Close
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CalendarApp;

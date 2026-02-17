import CardBox from "src/components/shared/CardBox";
import { Button } from "src/components/ui/button";
import { Input } from "src/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "src/components/ui/select";
import { Separator } from "src/components/ui/separator";
import { Textarea } from "src/components/ui/textarea";

const ContactForm = () => {
  return (
    <>
      <div className="container-1218 mx-auto mt-30">
        <div className="grid grid-cols-12 lg:gap-7 gap-6">
          
          {/* LEFT SIDE */}
          <div className="lg:col-span-4 col-span-12">
            <div className="overflow-hidden rounded-tw bg-primary relative p-7 after:absolute after:content-[''] after:bg-[url('/src/assets/images/front-pages/background/contact-icon.png')] after:bg-no-repeat after:bg-right-top after:top-0 after:right-0 after:w-[325px] after:h-[325px]">
              <h5 className="text-lg font-bold text-white pb-4">Reach Out Today</h5>
              <p className="text-base text-white leading-7">
                Have questions or need assistance? We're just a message away.
              </p>

              <Separator className="my-4 bg-white/10" />

              <h5 className="text-lg font-bold text-white pb-4">Our Location</h5>
              <p className="text-base text-white leading-7">
                Visit us in person or find our contact details to connect with us directly.
              </p>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="lg:col-span-8 col-span-12">
            <CardBox>
              <div className="grid grid-cols-12 lg:gap-7 gap-6">
                
                {/* First Name */}
                <div className="lg:col-span-6 col-span-12">
                  <label htmlFor="nm" className="mb-2 block text-sm font-medium text-ld">
                    First Name *
                  </label>
                  <Input id="nm" type="text" placeholder="Name" required />
                </div>

                {/* Last Name */}
                <div className="lg:col-span-6 col-span-12">
                  <label htmlFor="lnm" className="mb-2 block text-sm font-medium text-ld">
                    Last Name *
                  </label>
                  <Input id="lnm" type="text" placeholder="Last Name" required />
                </div>

                {/* Phone Number */}
                <div className="lg:col-span-6 col-span-12">
                  <label htmlFor="ph" className="mb-2 block text-sm font-medium text-ld">
                    Phone Number *
                  </label>
                  <Input id="ph" type="tel" placeholder="xxx xxx xxxx" required />
                </div>

                {/* Email */}
                <div className="lg:col-span-6 col-span-12">
                  <label htmlFor="em" className="mb-2 block text-sm font-medium text-ld">
                    Email *
                  </label>
                  <Input id="em" type="email" placeholder="Email address" required />
                </div>

                {/* Enquiry Select */}
                <div className="col-span-12">
                  <label className="mb-2 block text-sm font-medium text-ld">
                    Enquire related to *
                  </label>

                  <Select>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select Enquiry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Enquiry</SelectItem>
                      <SelectItem value="other">Other Enquiry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Message */}
                <div className="col-span-12">
                  <label htmlFor="msg" className="mb-2 block text-sm font-medium text-ld">
                    Message
                  </label>
                  <Textarea
                    id="msg"
                    placeholder="Write your message here..."
                    className="rounded-md"
                    required
                    rows={4}
                  />
                </div>

                {/* Submit Button */}
                <div className="col-span-12">
                  <Button className="sm:w-auto w-full ms-auto">
                    Send Message
                  </Button>
                </div>

              </div>
            </CardBox>
          </div>

        </div>
      </div>
    </>
  );
};

export default ContactForm;

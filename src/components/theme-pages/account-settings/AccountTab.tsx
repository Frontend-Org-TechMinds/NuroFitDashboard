import OutlineCard from "../../shared/OutlineCard";
import { Button } from "src/components/ui/button";
import { Label } from "src/components/ui/label";
import { Input } from "src/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "src/components/ui/select";
import userImg from "/src/assets/images/profile/user-1.jpg";

const AccountTab = () => {
  return (
    <>
      <div className="grid grid-cols-12 gap-[30px]">
        {/* Change Profile */}
        <div className="md:col-span-6 col-span-12 text-bodytext">
          <OutlineCard>
            <h5 className="card-title">Change Profile</h5>
            <p className="card-subtitle my-1">
              Change your profile picture from here
            </p>

            <div className="mx-auto text-center mt-5">
              <img
                src={userImg}
                alt="user"
                height="120"
                width="120"
                className="rounded-full mx-auto"
              />

              <div className="flex justify-center gap-3 py-6">
                <Button>Upload</Button>
                <Button variant="destructive">Reset</Button>
              </div>

              <p className="text-sm text-bodytext">
                Allowed JPG, GIF or PNG. Max size of 800K
              </p>
            </div>
          </OutlineCard>
        </div>

        {/* Change Password */}
        <div className="md:col-span-6 col-span-12">
          <OutlineCard className="h-full">
            <h5 className="card-title">Change Password</h5>
            <p className="card-subtitle my-1">
              To change your password please confirm here
            </p>

            <div className="flex flex-col gap-3 mt-6">
              {/* Current Password */}
              <div>
                <Label htmlFor="cpwd" className="mb-2 block">
                  Current Password
                </Label>
                <Input id="cpwd" type="password" />
              </div>

              {/* New Password */}
              <div>
                <Label htmlFor="npwd" className="mb-2 block">
                  New Password
                </Label>
                <Input id="npwd" type="password" />
              </div>

              {/* Confirm Password */}
              <div>
                <Label htmlFor="cfpwd" className="mb-2 block">
                  Confirm Password
                </Label>
                <Input id="cfpwd" type="password" />
              </div>
            </div>
          </OutlineCard>
        </div>

        {/* Personal Details */}
        <div className="col-span-12">
          <OutlineCard>
            <h5 className="card-title">Personal Details</h5>
            <p className="card-subtitle my-1">
              To change your personal detail, edit and save from here
            </p>

            <div className="grid grid-cols-12 gap-6">
              {/* Left Column */}
              <div className="md:col-span-6 col-span-12">
                <div className="flex flex-col gap-3 mt-3">
                  {/* Name */}
                  <div>
                    <Label htmlFor="ynm" className="mb-2 block">
                      Your Name
                    </Label>
                    <Input
                      id="ynm"
                      type="text"
                      placeholder="Mathew Anderson"
                    />
                  </div>

                  {/* Location */}
                  <div>
                    <Label className="mb-2 block">Location</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Country" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="usa">United States</SelectItem>
                        <SelectItem value="canada">Canada</SelectItem>
                        <SelectItem value="france">France</SelectItem>
                        <SelectItem value="germany">Germany</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Email */}
                  <div>
                    <Label htmlFor="em" className="mb-2 block">
                      Email
                    </Label>
                    <Input
                      id="em"
                      type="email"
                      placeholder="info@MatDash.com"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="md:col-span-6 col-span-12">
                <div className="flex flex-col gap-3 mt-3">
                  {/* Store Name */}
                  <div>
                    <Label htmlFor="store" className="mb-2 block">
                      Store Name
                    </Label>
                    <Input
                      id="store"
                      type="text"
                      placeholder="Macima Studio"
                    />
                  </div>

                  {/* Currency */}
                  <div>
                    <Label className="mb-2 block">Currency</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Currency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="inr">India (INR)</SelectItem>
                        <SelectItem value="usd">US Dollar ($)</SelectItem>
                        <SelectItem value="gbp">
                          United Kingdom (Pound)
                        </SelectItem>
                        <SelectItem value="rub">Russia (Ruble)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Phone */}
                  <div>
                    <Label htmlFor="ph" className="mb-2 block">
                      Phone
                    </Label>
                    <Input
                      id="ph"
                      type="text"
                      placeholder="+91 1234567895"
                    />
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="col-span-12 -mt-4">
                <Label htmlFor="add" className="mb-2 block">
                  Address
                </Label>
                <Input
                  id="add"
                  type="text"
                  placeholder="814 Howard Street, 120065, India"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 pt-5">
              <Button>Save</Button>
              <Button variant="destructive">Cancel</Button>
            </div>
          </OutlineCard>
        </div>
      </div>
    </>
  );
};

export default AccountTab;

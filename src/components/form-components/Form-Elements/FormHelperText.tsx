import CardBox from "../../shared/CardBox";
import { Label } from "src/components/ui/label";
import { Input } from "src/components/ui/input";

const FormHelperText = () => {
  return (
    <div>
      <CardBox>
        <h4 className="text-lg font-semibold mb-4">Form Helper Text</h4>
        <div className="max-w-md">
          <div className="mb-2 block">
            <Label htmlFor="email3">Your email</Label>
          </div>
          <Input
            id="email3"
            type="email"
            placeholder="name@matdash.com"
            required
            className="form-control mb-2"
          />
          <p className="text-ld">
            <>
              We’ll never share your details. Read our
              <a
                href="#"
                className="ml-1 font-medium text-primary hover:underline dark:text-primary"
              >
                Privacy Policy
              </a>
              .
            </>
          </p>
        </div>
      </CardBox>
    </div>
  );
};

export default FormHelperText;

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { TvIcon, MailIcon } from "lucide-react";

export default function Page() {
  return (
    <div className="grid grid-cols-5 gap-2">
      <Button variant={"destructive"}>destructive</Button>
      <Button variant={"ghost"}>ghost</Button>
      <Button variant={"link"}>link</Button>
      <Button variant={"outline"}>outline</Button>
      <Button variant={"secondary"}>secondary</Button>
      <Button variant={"success"}>success</Button>
      <Button variant={"default"}>default</Button>
      <Button variant={"default"} capitalize={false}>
        default
      </Button>
      <Button variant={"outline"} size={"icon"}>
        <TvIcon />
      </Button>

      <Button variant={"outline"}>
        <MailIcon />
        Log in with email
      </Button>

      <Button variant={"outline"} disabled>
        <Spinner />
        Generating
      </Button>
    </div>
  );
}

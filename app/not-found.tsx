import { Metadata } from "next";
import Navigation from "./components/navigation";

export const metadata: Metadata = {
  title: "NotFound",
};

export default function NotFound() {
  return (
    <div>
      <h1>Not Found!</h1>
    </div>
  );
}

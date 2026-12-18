import { BigFooter, Journal, Letter, Story } from "@/lab/components/Editorial";

export const metadata = { title: "Editorial" };

export default function EditorialLab() {
  return (
    <>
      <h1 className="sr-only">Editorial prototypes: story, journal, newsletter and footer</h1>
      <Story />
      <Journal />
      <Letter />
      <BigFooter />
    </>
  );
}

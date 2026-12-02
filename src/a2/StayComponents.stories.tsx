import type { Meta, StoryObj } from "@storybook/react";
import { ConfirmationCard, ListingCard, MainNavigation, PropertyHighlight, ReservationCard, ReturnLink } from "./StayComponents";
import { detailPath, previewStays, rillwayStay } from "./stays";
import { useCurrency } from "./preferences";

const meta = {
  title: "SD3781 A2 / Stays",
  decorators: [(Story) => <div className="a2"><Story /></div>],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function NavigationExample() {
  const [currency, setCurrency] = useCurrency();
  return <MainNavigation currency={currency} onCurrency={setCurrency} />;
}
export const Navigation: Story = { render: () => <NavigationExample /> };
export const LinkedListing: Story = { render: () => <ListingCard stay={rillwayStay} href={detailPath} /> };
export const PreviewListing: Story = { render: () => <ListingCard stay={previewStays[0]!} /> };
export const Highlight: Story = {
  render: () => <div style={{ maxWidth: 349 }}><PropertyHighlight>A log cabin with a metal roof and a clearing at the edge of the woods.</PropertyHighlight></div>,
};
export const Reservation: Story = { render: () => <ReservationCard /> };
export const Confirmation: Story = { render: () => <ConfirmationCard /> };
export const BackToStays: Story = { render: () => <ReturnLink /> };

/**
 * Homepage hero demo: the animated phone and week calendar under the hero headline.
 * Status: needs-review. Every name, time and job here is an example, not client data;
 * the caption under the demo says so.
 */
import type { TeamSlug } from "./team";

export type HeroDemoScene = {
  /** Which AI team member handles this scene (name and icon come from content/team.ts). */
  agent: TeamSlug;
  /** Small line at the top of the phone. */
  header: string;
  /** The kind of business in this scene. */
  niche: string;
  /** Phone status before, during and after the agent acts. */
  waiting: string;
  acting: string;
  /** Line at the bottom of the phone. */
  footer: string;
  /** Label above the conversation. */
  channel: string;
  /** True for a voice call (shows a sound wave). */
  call?: boolean;
  /** Two messages. "customer" sits on the left, "ai" on the right. */
  messages: { from: "customer" | "ai"; text: string }[];
  /** The result card. */
  result: { title: string; detail: string };
  /** Calendar slot the booking lands in: day 0 to 4 (Mon to Fri), row 0 to 3. Leave out for a review. */
  slot?: { day: number; row: number; time: string; title: string };
};

export const heroDemo = {
  /** Read by screen readers in place of the animation. */
  alt: "Animation: your AI team answers a call, replies to an Instagram message, follows up on a quiet quote and asks for a review. Each booking drops into the week's calendar.",
  caption: "Example week. Names, times and jobs are for illustration.",
  done: "Done",
  days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  tiles: { answered: "leads answered", answeredJoin: "of", missed: "leads missed", reviews: "new 5-star reviews" },
  listTitle: "Handled this week",
  /** Jobs already on the example calendar before the animation starts. */
  booked: [
    { day: 0, row: 0, time: "9:00", title: "Boiler service", agent: "receptionist" },
    { day: 0, row: 2, time: "1:30", title: "Quote follow-up", agent: "follow-up-agent" },
    { day: 1, row: 3, time: "3:00", title: "Flat viewing", agent: "lead-responder" },
    { day: 2, row: 0, time: "8:30", title: "Gym tour", agent: "lead-responder" },
    { day: 2, row: 2, time: "1:00", title: "Drain unblock", agent: "receptionist" },
    { day: 3, row: 2, time: "2:00", title: "Flat viewing", agent: "receptionist" },
    { day: 4, row: 0, time: "9:30", title: "PT session", agent: "lead-responder" },
    { day: 4, row: 3, time: "4:15", title: "Emergency", agent: "receptionist" },
  ] as { day: number; row: number; time: string; title: string; agent: TeamSlug }[],
  scenes: [
    {
      agent: "receptionist",
      header: "Incoming call, 9:42 PM",
      niche: "HVAC company",
      waiting: "Ringing",
      acting: "Answering for you",
      footer: "You don't need to pick up",
      channel: "Live on the call",
      call: true,
      messages: [
        { from: "customer", text: "My AC just stopped working!" },
        { from: "ai", text: "A technician can come at 2 PM tomorrow. Shall I book it?" },
      ],
      result: { title: "Job booked", detail: "Tue 2:00 PM, AC repair" },
      slot: { day: 1, row: 1, time: "2:00", title: "AC repair" },
    },
    {
      agent: "lead-responder",
      header: "Instagram message, Sunday",
      niche: "Gym",
      waiting: "New message",
      acting: "Replying in seconds",
      footer: "Every message, form and ad lead",
      channel: "Instagram message",
      messages: [
        { from: "customer", text: "Do you offer a free trial?" },
        { from: "ai", text: "Yes! Want to come in Wednesday at 6 PM?" },
      ],
      result: { title: "Trial booked", detail: "Wed 6:00 PM, gym trial" },
      slot: { day: 2, row: 1, time: "6:00", title: "Gym trial" },
    },
    {
      agent: "follow-up-agent",
      header: "Quote sent 3 days ago",
      niche: "Roofing contractor",
      waiting: "Lead went quiet",
      acting: "Following up",
      footer: "No lead left behind",
      channel: "Text message",
      messages: [
        { from: "ai", text: "Hi Dan, still need that roof quote looked at?" },
        { from: "customer", text: "Yes, let's go ahead!" },
      ],
      result: { title: "Job booked", detail: "Thu 9:00 AM, roof repair" },
      slot: { day: 3, row: 0, time: "9:00", title: "Roof repair" },
    },
    {
      agent: "reviews-agent",
      header: "Viewing completed",
      niche: "Rental agency",
      waiting: "Job finished",
      acting: "Asking for a review",
      footer: "Sent after every job",
      channel: "Text message",
      messages: [
        { from: "ai", text: "Thanks for viewing with us! Mind leaving a quick review?" },
        { from: "customer", text: "Done. You were great!" },
      ],
      result: { title: "New 5-star review", detail: "Posted on Google" },
    },
  ] as HeroDemoScene[],
};

import {
  ArrowsClockwiseIcon,
  BellIcon,
  CalendarCheckIcon,
  ChatCircleDotsIcon,
  ChatTextIcon,
  InstagramLogoIcon,
  LightningIcon,
  MegaphoneIcon,
  MessengerLogoIcon,
  PhoneCallIcon,
  PhoneIcon,
  PhoneTransferIcon,
  SealCheckIcon,
  SparkleIcon,
  StarIcon,
  UserCircleCheckIcon,
  WrenchIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { IconProps } from "@phosphor-icons/react";
import type { ComponentType } from "react";

/** Icons that content/team.ts can name on AI employee pages. */
const registry: Record<string, ComponentType<IconProps>> = {
  Instagram: InstagramLogoIcon,
  Messenger: MessengerLogoIcon,
  ChatText: ChatTextIcon,
  ChatCircleDots: ChatCircleDotsIcon,
  Megaphone: MegaphoneIcon,
  Sparkle: SparkleIcon,
  CalendarCheck: CalendarCheckIcon,
  Phone: PhoneIcon,
  PhoneTransfer: PhoneTransferIcon,
  ArrowsClockwise: ArrowsClockwiseIcon,
  Star: StarIcon,
  PhoneCall: PhoneCallIcon,
  Wrench: WrenchIcon,
  SealCheck: SealCheckIcon,
  Lightning: LightningIcon,
  UserCircleCheck: UserCircleCheckIcon,
  Bell: BellIcon,
};

export function AgentIcon({ name, ...props }: { name: string } & IconProps) {
  const Icon = registry[name] ?? SparkleIcon;
  return <Icon aria-hidden {...props} />;
}

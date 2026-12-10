import {
  ArrowLeft,
  ArrowRight,
  Home,
  BookOpen,
  Sparkles,
  Puzzle,
  Store,
  Gift,
  Check,
  Plus,
  X,
  RotateCcw,
  Trophy,
  Timer,
  Layers,
  Hand,
  PlayCircle,
  SlidersHorizontal,
  LayoutGrid,
  LockKeyhole,
  BadgeCheck,
  ShieldCheck,
  CheckCheck,
  CircleCheck,
  Hourglass,
  User,
  Users,
  PartyPopper,
  CreditCard,
  Award,
} from "lucide-react";
const icons = {
  arrow_back: ArrowLeft,
  arrow_forward: ArrowRight,
  home: Home,
  auto_stories: BookOpen,
  auto_awesome: Sparkles,
  extension: Puzzle,
  storefront: Store,
  redeem: Gift,
  card_giftcard: Gift,
  check: Check,
  add: Plus,
  close: X,
  refresh: RotateCcw,
  emoji_events: Trophy,
  timer: Timer,
  style: Layers,
  touch_app: Hand,
  play_circle: PlayCircle,
  tune: SlidersHorizontal,
  grid_view: LayoutGrid,
  lock: LockKeyhole,
  verified: BadgeCheck,
  shield: ShieldCheck,
  done_all: CheckCheck,
  check_circle: CircleCheck,
  hourglass_bottom: Hourglass,
  person: User,
  diversity_3: Users,
  celebration: PartyPopper,
  point_of_sale: CreditCard,
  workspace_premium: Award,
};
export function Icon({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  const Component = icons[name as keyof typeof icons] || Sparkles;
  return (
    <Component
      aria-hidden="true"
      className={"sard-icon " + className}
      strokeWidth={1.8}
    />
  );
}

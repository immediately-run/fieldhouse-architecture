import {
  Archive, ArrowRightLeft, Ban, Bell, BellRing, BookOpen, Bot, Box, BrainCircuit, Cloud, Coins, Cog,
  DoorOpen, Eye, EyeOff, FileCode, Filter, Fingerprint, Flame, FlaskConical, FolderGit2, Gauge, GitBranch,
  GitMerge, Github, Hand, Key, KeyRound, Laptop, LayoutDashboard, Layers, ListChecks, Lock, MessageSquare,
  Network, PackageCheck, PanelsTopLeft, Pin, Play, RefreshCw, Rocket, Route, Router, Scale, ScrollText,
  SearchCheck, Send, Server, Settings, ShieldAlert, ShieldCheck, Sigma, Smartphone, Sparkle, Sparkles,
  Target, Terminal, Ticket, UserCog, Users, UsersRound, Waypoints, Workflow, Wrench,
  type LucideIcon,
} from 'lucide-react';

// Every icon the data names, by its Lucide name. The data stays plain strings so it reads
// as data; this table is the one place a name becomes a component.
const ICONS: Record<string, LucideIcon> = {
  Archive, ArrowRightLeft, Ban, Bell, BellRing, BookOpen, Bot, Box, BrainCircuit, Cloud, Coins, Cog,
  DoorOpen, Eye, EyeOff, FileCode, Filter, Fingerprint, Flame, FlaskConical, FolderGit2, Gauge, GitBranch,
  GitMerge, Github, Hand, Key, KeyRound, Laptop, LayoutDashboard, Layers, ListChecks, Lock, MessageSquare,
  Network, PackageCheck, PanelsTopLeft, Pin, Play, RefreshCw, Rocket, Route, Router, Scale, ScrollText,
  SearchCheck, Send, Server, Settings, ShieldAlert, ShieldCheck, Sigma, Smartphone, Sparkle, Sparkles,
  Target, Terminal, Ticket, UserCog, Users, UsersRound, Waypoints, Workflow, Wrench,
};

/** The Lucide component for a name the data uses; an unknown name fails loudly. */
export function iconFor(name: string): LucideIcon {
  const icon = ICONS[name];
  if (!icon) throw new Error(`no icon named ${name}`);
  return icon;
}

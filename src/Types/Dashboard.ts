import type { ReactNode } from "react";

export type NavItem = {
  logo: ReactNode;
  label: string;
  path: string;
};

export type AsideBarProps = {
  navigation: NavItem[];
};

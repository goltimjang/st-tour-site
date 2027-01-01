import { sagaSakura } from "./saga-sakura";

export const sagaEvent = {
  href: sagaSakura.path,
  label: sagaSakura.title,
  status: "진행중",
} as const;

export const royalEvent = {
  href: "/promotion/",
  label: "로얄CC 클럽 페스티벌",
  status: "종료",
} as const;

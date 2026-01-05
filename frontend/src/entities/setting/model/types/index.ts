export type Setting = {
  id: SETTING_IDS;
  title: string;
  description: string;
};

// @ts-ignore
export enum SETTING_IDS {
  SUMMATIZATION = "summarization",
  STATISTICS = "statistics",
  FIX = "fix",
  MINIMIZE = "minimize",
}

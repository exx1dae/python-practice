import { SETTINGS_ITEMS } from "../model/data";
import type { Setting } from "../model/types";
import { SettingEmpty } from "./SettingEmpty";
import { SettingItem } from "./SettingItem";

type SettingListProps = {
  settings?: Setting[];
  selectedIds: string[];
  onSelectionChange: (id: string, isChecked: boolean) => void;
};

export const SettingList = (props: SettingListProps) => {
  const { settings = SETTINGS_ITEMS, onSelectionChange, selectedIds } = props;

  if (!settings.length) {
    return <SettingEmpty />;
  }

  return (
    <ul className="flex flex-col gap-3">
      {settings.map(({ id, ...setting }) => (
        <SettingItem
          {...setting}
          id={id}
          key={id}
          isChecked={selectedIds.includes(id)}
          onCheckedChange={(isChecked) => onSelectionChange(id, isChecked)}
        />
      ))}
    </ul>
  );
};

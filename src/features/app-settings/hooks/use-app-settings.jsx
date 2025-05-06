import { useHeaderContext } from "../contexts/app-settings-context";

export default function useAppSettings() {
  return useHeaderContext();
}

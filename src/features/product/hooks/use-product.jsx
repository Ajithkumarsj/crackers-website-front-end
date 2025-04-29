import { useProductContext } from "../contexts/product-context";

// This hook will make consuming context easier in other components
export default function useProduct() {
  return useProductContext();
}

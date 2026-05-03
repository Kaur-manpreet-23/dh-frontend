import { apiFetch } from "@/lib/api";

export async function getCurrentSubscription() {
  return apiFetch("/subscription/current");
}
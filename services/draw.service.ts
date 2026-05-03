import { apiFetch } from "@/lib/api";

export async function getEligibility() {
  return apiFetch("/draws/eligibility");
}
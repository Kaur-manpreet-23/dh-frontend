import { apiFetch } from "@/lib/api";

export async function submitScore(data: {
  score: number;
  scoreDate: string;
}) {
  return apiFetch("/scores", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function getLatestScores() {
  return apiFetch("/scores/latest");
}
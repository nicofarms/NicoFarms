import { apiRequest } from "./client";

export async function getStaff() {
  const result = await apiRequest("/staff", { cache: "no-store" });
  if (!Array.isArray(result?.staff)) {
    throw new Error("The staff API returned an unexpected response.");
  }

  const oldestFirst = [...result.staff].reverse();
  const founderIndex = oldestFirst.findIndex((member) => {
    const office = member.office?.toLowerCase() || "";
    return office.includes("founder") && office.includes("chief executive officer");
  });

  if (founderIndex <= 0) return oldestFirst;

  const [founder] = oldestFirst.splice(founderIndex, 1);
  return [founder, ...oldestFirst];
}

export function createStaffMember(member, token) {
  return apiRequest("/staff", {
    method: "POST",
    token,
    body: member,
  });
}

export function updateStaffMember(id, member, token) {
  return apiRequest(`/staff/${encodeURIComponent(id)}`, {
    method: "PUT",
    token,
    body: member,
  });
}

export function deleteStaffMember(id, token) {
  return apiRequest(`/staff/${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
}

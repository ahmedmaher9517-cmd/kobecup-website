export const GOVERNORATES = [
  "القاهرة",
  "الجيزة",
  "الإسكندرية",
  "القليوبية",
  "الشرقية",
  "الدقهلية",
  "البحيرة",
  "المنوفية",
  "الغربية",
  "كفر الشيخ",
  "دمياط",
  "بورسعيد",
  "الإسماعيلية",
  "السويس",
  "شمال سيناء",
  "جنوب سيناء",
  "الفيوم",
  "بني سويف",
  "المنيا",
  "أسيوط",
  "سوهاج",
  "قنا",
  "الأقصر",
  "أسوان",
  "البحر الأحمر",
  "الوادي الجديد",
  "مطروح",
] as const;

export type AddressFields = {
  governorate: string;
  area: string;
  street: string;
  building: string;
  floor: string;
  apartment: string;
  landmark: string;
  notes?: string;
};

export type StoredAddress = {
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  governorate?: string;
  area?: string;
  street?: string;
  building?: string;
  floor?: string;
  apartment?: string;
  landmark?: string;
  notes?: string;
  address?: string;
};

export function composeAddressLine(fields: AddressFields): string {
  const parts: string[] = [];
  if (fields.street.trim()) parts.push(fields.street.trim());
  if (fields.building.trim()) parts.push(`عمارة ${fields.building.trim()}`);
  if (fields.floor.trim()) parts.push(`دور ${fields.floor.trim()}`);
  if (fields.apartment.trim()) parts.push(`شقة ${fields.apartment.trim()}`);
  if (fields.landmark.trim()) parts.push(`علامة: ${fields.landmark.trim()}`);
  return parts.join("، ");
}

export function formatStoredAddress(address?: StoredAddress | null): string[] {
  if (!address) return [];
  const lines: string[] = [];
  if (address.name) lines.push(address.name);
  const locality = [address.area, address.governorate || address.city].filter(Boolean).join("، ");
  if (locality) lines.push(locality);
  if (address.address) lines.push(address.address);
  if (address.notes) lines.push(`ملاحظة: ${address.notes}`);
  return lines;
}

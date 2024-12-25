export function encodeQueryParams(params: Record<string, unknown>): string {
  return Object.entries(params)
    .map(([key, value]) => {
      if (value === null) {
        return "";
      }
      if (typeof value === "object") {
        return encodeQueryParams(value as Record<string, unknown>);
      }
      return `${key}=${encodeURIComponent(value as string)}`;
    })
    .join("&");
}

export function serviceUrl(uri: string): string {
  return `${import.meta.env.VITE_SERVER_URL ?? ""}/api${uri}`;
}

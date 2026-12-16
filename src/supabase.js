import { createClient } from "@supabase/supabase-js";
import { DEVICE_ID_KEY, SUPABASE_ANON_KEY, SUPABASE_URL } from "./constants";

const fetchWithDeviceId = (input, init = {}) => {
  const headers = new Headers(init.headers);

  try {
    const deviceId = localStorage.getItem(DEVICE_ID_KEY);
    if (deviceId) headers.set("x-device-id", deviceId);
  } catch {}

  return fetch(input, { ...init, headers });
};

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  global: { fetch: fetchWithDeviceId }
});

import { connection } from "next/server";
import Kiosk from "@/components/Kiosk";
import { storageConfig } from "@/lib/storage-config";

export default async function Page() {
  await connection();
  return <Kiosk demo={storageConfig().mode === "demo"} />;
}

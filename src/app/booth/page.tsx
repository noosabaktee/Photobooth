import { KioskFooter } from "@/components/kiosk";
import { Booth } from "@/components/booth";
import { storageMode } from "@/lib/storage";
export const dynamic = "force-dynamic";
export default function BoothPage() {
  return (
    <div className="kiosk-shell booth-shell">
      <div className="booth-backdrop" aria-hidden="true">
        <span className="backdrop-swoop backdrop-swoop-mint" />
        <span className="backdrop-swoop backdrop-swoop-peach" />
        <span className="backdrop-burst" />
        <span className="backdrop-strip">
          <i />
          <i />
          <i />
        </span>
        <span className="backdrop-spark backdrop-spark-red" />
        <span className="backdrop-spark backdrop-spark-green" />
      </div>
      <main className="booth-main">
        <Booth mode={storageMode()} />
      </main>
      <KioskFooter />
    </div>
  );
}

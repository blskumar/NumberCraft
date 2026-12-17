import { eraseGuestData } from '@/lib/erase-guest';

export default function EraseGuestData() {
  return (
    <button
      type="button"
      onClick={() => {
        if (!window.confirm('Erase your name, history and badges from this browser? This cannot be undone.')) return;
        eraseGuestData();
        window.location.reload();
      }}
      className="mt-4 min-h-[44px] text-xs font-semibold text-[#BE123C] underline underline-offset-2"
    >
      Erase my data on this device
    </button>
  );
}

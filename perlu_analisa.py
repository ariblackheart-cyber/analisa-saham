"""Cek apakah analisa harian perlu dijalankan.

Jadwal GitHub Actions sering terlambat atau terlewat, jadi workflow dicoba beberapa kali
setelah bursa tutup. Skrip ini mencegah analisa yang sama dijalankan dua kali: analisa
dianggap perlu jika run terakhir yang berhasil (reports/terakhir.txt) lebih tua dari
penutupan bursa terakhir (hari kerja, 16:15 WIB).

    python perlu_analisa.py            # cetak "ya" atau "tidak"
    python perlu_analisa.py --tandai   # catat bahwa analisa barusan selesai
"""
import sys
from datetime import datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

WIB = ZoneInfo("Asia/Jakarta")
PENANDA = Path(__file__).resolve().parent / "reports" / "terakhir.txt"


def tutup_terakhir(now: datetime) -> datetime:
    t = now.replace(hour=16, minute=15, second=0, microsecond=0)
    if now < t:
        t -= timedelta(days=1)
    while t.weekday() >= 5:          # Sabtu/Minggu: mundur ke Jumat
        t -= timedelta(days=1)
    return t


def terakhir() -> datetime | None:
    try:
        return datetime.fromisoformat(PENANDA.read_text().strip())
    except (OSError, ValueError):
        return None


def perlu(now: datetime | None = None) -> bool:
    now = now or datetime.now(WIB)
    t = terakhir()
    return t is None or t < tutup_terakhir(now)


if __name__ == "__main__":
    if "--tandai" in sys.argv:
        PENANDA.parent.mkdir(exist_ok=True)
        PENANDA.write_text(datetime.now(WIB).isoformat(timespec="seconds") + "\n")
    else:
        print("ya" if perlu() else "tidak")

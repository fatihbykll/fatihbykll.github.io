from statistics import mean
def clean(rows: list[dict]) -> list[dict]:
    """
    age boş olan kayıtları eler; age'i int'e çevirir.
    """
    ok = []
    for r in rows:
        if not r.get("age"):
            continue
        try:
            age = int(r["age"])
        except ValueError:
            continue
        ok.append({"name": r.get("name","").strip(),
                   "age": age,
                   "city": r.get("city","").strip()})
    return ok

def stats(valid: list[dict]) -> dict:
    if not valid:
        return {"count": 0, "avg_age": None, "by_city": {}}
    ages = [r["age"] for r in valid]
    by_city = {}
    for r in valid:
        by_city[r["city"]] = by_city.get(r["city"], 0) + 1
    return {"count": len(valid), "avg_age": round(mean(ages),2), "by_city": by_city}

def build_report(st: dict) -> str:
    lines = []
    lines.append("# Basit Rapor")
    lines.append("")
    lines.append(f"- Geçerli kayıt sayısı: {st['count']}")
    lines.append(f"- Ortalama yaş: {st['avg_age']}")
    lines.append("")
    lines.append("## Şehir dağılımı")
    for c, n in sorted(st["by_city"].items()):
        lines.append(f"- {c}: {n}")
    lines.append("")
    return "\n".join(lines) + "\n"

# --- Uygulama ---

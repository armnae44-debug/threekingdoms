"""원고를 고친 뒤 그림·음악·지도 연결이 끊긴 곳을 찾는다.

게임에넣기.py 가 끝날 때 자동으로 돈다. 따로 돌릴 때: python3 tools/연결검사.py
지금 남은 것을 다 확인하고 넘어가도 될 때: python3 tools/연결검사.py --기준갱신
기준 파일(연결검사_기준.txt)에 없는 새 문제만 보여 준다.

찾는 것
1. 장면 제목으로 붙인 것(배경 SCENEBG, 음악 MUS130, 지도 SCENEMAP)인데 그 제목의 장면이 원고에 없거나,
   '#n'(같은 제목 n번째)이 원고에 있는 횟수보다 큰 것
2. 문장 앞머리로 붙인 것(장면 중간 배경 TRIG96, 사건 그림 EV)인데 그 문장을 원고에서 못 찾는 것
3. 배경 표(SCENEBG)에 없는 장면 (자동 추정 배경으로 나간다)
4. 그림 파일이 assets/bg 에 없는 것 (배경, 사건 그림, 원고 안 그림 줄)
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path

T = Path(__file__).resolve().parent
ROOT = T.parent.parent.parent
HTML = ROOT / "index.html"
BG = ROOT / "assets" / "bg"
MS_OLD = {1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 12, 11: 13, 12: 14}
OLD_NEW = {v: k for k, v in MS_OLD.items()}

STR = r"'((?:[^'\\]|\\.)*)'"


def block(src, start):
    """start 위치의 여는 괄호({ 또는 [)에 짝이 맞는 닫는 괄호까지 잘라 준다. 문자열 안의 괄호는 건너뛴다."""
    op = src[start]
    cl = {"{": "}", "[": "]", "(": ")"}[op]
    depth, i, q = 0, start, None
    while i < len(src):
        c = src[i]
        if q:
            if c == "\\":
                i += 2
                continue
            if c == q:
                q = None
        elif c in "'\"`":
            q = c
        elif c == op:
            depth += 1
        elif c == cl:
            depth -= 1
            if depth == 0:
                return src[start:i + 1]
        i += 1
    return src[start:]


def table(src, name):
    """const NAME={...} 의 '장:제목(#n)':값 쌍을 모은다."""
    out = {}
    for m in re.finditer(r"const " + name + r"\s*=\s*\{", src):
        body = block(src, m.end() - 1)
        for k in re.finditer(STR + r"\s*:\s*(\[[^\]]*\]|" + STR + ")", body):
            key = k.group(1)
            if re.match(r"^\d+:", key):
                v = re.findall(STR, k.group(2))
                out[key] = v[0] if v else ""
    return out


def main():
    D = json.loads((T / "게임데이터.json").read_text(encoding="utf-8"))
    src = HTML.read_text(encoding="utf-8")
    eng = (T / "게임엔진.js").read_text(encoding="utf-8")

    scenes, texts = {}, {}
    for ch, ev in D.items():
        scenes[ch] = Counter(e.get("title", "") for e in ev if e["t"] == "scene" and e.get("title"))
        texts[ch] = [re.sub(r"<[^>]*>", "", str(e.get("text", ""))) for e in ev if e["t"] == "line"]

    probs = []

    # 1. 장면 제목 표
    sb = table(eng, "SCENEBG")
    tabs = {"배경(SCENEBG)": sb, "음악(MUS130)": table(src, "MUS130"), "지도(SCENEMAP)": table(src, "SCENEMAP")}
    for nm, tb in tabs.items():
        for key in tb:
            ch, rest = key.split(":", 1)
            title, _, n = rest.partition("#")
            cnt = scenes.get(ch, Counter()).get(title, 0)
            if cnt == 0:
                probs.append(f"{ch}장 {nm}: 장면 '{title}'이 원고에 없다")
            elif n and int(n) > cnt:
                probs.append(f"{ch}장 {nm}: 장면 '{title}'은 {cnt}번뿐인데 #{n}에 붙어 있다")

    # 2. 문장 앞머리로 붙인 것
    def find(ch_new, head):
        return any(head in t for t in texts.get(str(ch_new), []))

    trig = []  # (옛 장, 머리말, 배경)
    m = re.search(r"const TRIG96\s*=\s*\{", src)
    if m:
        body = block(src, m.end() - 1)
        for cm in re.finditer(r"(\d+)\s*:\s*\[", body):
            lst = block(body, cm.end() - 1)
            if lst.count("[") < 2:
                continue
            for p in re.finditer(r"\[" + STR + r"\s*,\s*" + STR + r"\]", lst):
                trig.append((int(cm.group(1)), p.group(1), p.group(2)))
    for am in re.finditer(r"\badd(?:T)?\((\d+)\s*,\s*\[", src):
        lst = block(src, am.end() - 1)
        for p in re.finditer(r"\[" + STR + r"\s*,\s*" + STR + r"\]", lst):
            trig.append((int(am.group(1)), p.group(1), p.group(2)))
    for sm in re.finditer(r"setT\(" + STR + r"\s*,\s*" + STR + r"\)", src):
        trig.append((8, sm.group(1), sm.group(2)))
    seen = set()
    for old, head, k in trig:
        if (old, head) in seen or old not in OLD_NEW:
            continue
        seen.add((old, head))
        if not find(OLD_NEW[old], head):
            probs.append(f"{OLD_NEW[old]}장 장면 중간 배경({k}): '{head}' 문장을 원고에서 못 찾는다")
        have_bg = {p.stem for p in BG.glob("*.webp")}
        alias = dict(re.findall(r"(ch\d+_\w+):'(ch\d+_\w+)'", src[src.find("const BGALIAS96"):]))
        cands = [f"ch{old}_{k}", k]
        if not any(c in have_bg or alias.get(c) in have_bg for c in cands) and not re.search(r"\b" + re.escape(k) + r"\s*:\s*BG\.", src):
            probs.append(f"{OLD_NEW[old]}장 장면 중간 배경 '{head}': 그림 {k} 를 찾을 수 없다")

    evs = []
    m = re.search(r"const EV\s*=\s*\[", src)
    if m:
        body = block(src, m.end() - 1)
        for e in re.finditer(r"\{\s*ch:\s*(\d+)\s*,\s*on:\s*" + STR + r"\s*,\s*off:\s*(\[[^\]]*\]|" + STR + r")\s*,\s*img:\s*" + STR, body):
            old, on, offs, img = int(e.group(1)), e.group(2), re.findall(STR, e.group(3)), e.group(5)
            evs.append(img)
            if old not in OLD_NEW:
                continue
            ch = OLD_NEW[old]
            if not find(ch, on):
                probs.append(f"{ch}장 사건 그림({img}): 시작 문장 '{on}'을 원고에서 못 찾는다")
            for o in offs:
                if not find(ch, o):
                    probs.append(f"{ch}장 사건 그림({img}): 끝 문장 '{o}'을 원고에서 못 찾는다")

    # 2-1. 10장 그림 위 장면(게임10장장면.js)이 기다리는 문장 앞머리
    s139 = (T / "게임10장장면.js").read_text(encoding="utf-8")
    heads = []
    for nm in ("CUE", "CLUE"):
        m = re.search(r"const " + nm + r"=\[", s139)
        heads += re.findall(r"^\s*\[" + STR, block(s139, m.end() - 1), re.M) + re.findall(r"\],\[" + STR + r",off", block(s139, m.end() - 1))
    heads += re.findall(r"(?:HANDS|AGAIN|LITTER|NEXT)=" + STR, s139)
    for h in heads:
        if not any(t.startswith(h) for t in texts.get("10", [])):
            probs.append(f"10장 그림 위 장면: '{h}'로 시작하는 문장을 원고에서 못 찾는다")
    for k in set(re.findall(r"pic\('(\w+)'\)", s139)):
        if not (BG / f"ch12_{k}.webp").exists():
            probs.append(f"그림 파일 없음: assets/bg/ch12_{k}.webp")

    # 2-2. 본문 사이의 놀이(게임놀이.js)가 기다리는 문장 앞머리와 화면 파일
    s140 = (T / "게임놀이.js").read_text(encoding="utf-8")
    m = re.search(r"const LINES=\{", s140)
    plays = 0
    for g in re.finditer(r"(\w+):\[(\d+),([^\]]*)\]", block(s140, m.end() - 1)):
        for h in re.findall(STR, g.group(3)):
            plays += 1
            if not any(t.startswith(h) for t in texts.get(g.group(2), [])):
                probs.append(f"{g.group(2)}장 놀이({g.group(1)}): '{h}'로 시작하는 문장을 원고에서 못 찾는다")
    for h in re.findall(STR, re.search(r"const AFTER=\[(.*?)\]", s140).group(1)):
        if not any(t.startswith(h) for c in ("1", "2", "4", "5", "6", "7", "8", "10", "11", "12") for t in texts.get(c, [])):
            probs.append(f"놀이 바로 다음 문장: '{h}'를 원고에서 못 찾는다")
    for f in ("book1", "book", "list4", "book5", "road", "names", "dig8", "fire10", "hand10", "moor", "tower", "feast", "sleep", "silk", "banner", "cart", "yanl", "aim"):
        if not (ROOT / "assets" / "play" / f"{f}.html").exists():
            probs.append(f"놀이 화면 없음: assets/play/{f}.html")

    # 3. 배경 표에 없는 장면
    nobg = []
    for ch, cnt in scenes.items():
        for title, c in cnt.items():
            for n in range(1, c + 1):
                if f"{ch}:{title}#{n}" not in sb and f"{ch}:{title}" not in sb:
                    nobg.append(f"{ch}장 '{title}'" + (f" #{n}" if c > 1 else ""))
    for x in nobg:
        probs.append(f"{x}: 배경 표에 없다 (자동 추정 배경으로 나간다)")

    # 4. 그림 파일
    have = {p.stem for p in BG.glob("*.webp")}
    for v in set(sb.values()) | set(evs):
        if v and v not in have:
            probs.append(f"그림 파일 없음: assets/bg/{v}.webp")
    for ch, ts in texts.items():
        for t in ts:
            for im in re.finditer(r"!\[[^\]]*\]\((?:\.\./)?img/([\w-]+)\.(?:jpg|png|webp)\)", t):
                if "ill_" + im.group(1) not in have:
                    probs.append(f"{ch}장 원고 그림 줄: assets/bg/ill_{im.group(1)}.webp 가 없다")

    n_tab = sum(len(t) for t in tabs.values())
    print(f"연결검사: 장면표 {n_tab}개, 중간 배경 {len(seen)}개, 사건 그림 {len(evs)}개, 10장 그림 위 장면 {len(heads)}개, 놀이 문장 {plays}개 확인")
    base_f = T / "연결검사_기준.txt"
    if "--기준갱신" in sys.argv:
        base_f.write_text("\n".join(probs) + "\n", encoding="utf-8")
        print(f"연결검사: 지금 상태 {len(probs)}곳을 기준으로 저장했다")
        return 0
    base = set(base_f.read_text(encoding="utf-8").splitlines()) if base_f.exists() else set()
    new = [p for p in probs if p not in base]
    gone = [p for p in base if p and p not in probs]
    if new:
        print(f"연결검사: 새로 끊긴 곳 {len(new)}곳")
        for p in new:
            print("  -", p)
    else:
        print("연결검사: 새로 끊긴 곳 없음")
    if base:
        print(f"연결검사: 원래 있던 것 {len(probs) - len(new)}곳은 기준 파일(tools/연결검사_기준.txt)에 있어 넘어간다" + (f", 고쳐져서 없어진 것 {len(gone)}곳" if gone else ""))
    return len(new)


if __name__ == "__main__":
    sys.exit(1 if main() else 0)

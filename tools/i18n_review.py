"""Exchange translations with partners through a spreadsheet.

    python tools/i18n_review.py export [file.xlsx]   # one sheet per language: key | English | translation | reviewer comment
    python tools/i18n_review.py import [file.xlsx]   # write the 'translation' column back into i18n/src/<lang>.json

After importing, run  python tools/i18n_build.py  to validate and rebuild the site files.
Reviewers should edit only the 'Translation' column (and may add comments). HTML tags such as
<strong>…</strong> must be kept around the corresponding words.
"""
import json, sys
from pathlib import Path
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'i18n' / 'src'
LANGS = {'el': 'Greek', 'ro': 'Romanian', 'fi': 'Finnish'}


def flatten(obj, prefix=''):
    """Yield (path, value) for every string leaf, e.g. data.records[2].concept"""
    if isinstance(obj, dict):
        for k, v in obj.items():
            yield from flatten(v, f'{prefix}.{k}' if prefix else k)
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            yield from flatten(v, f'{prefix}[{i}]')
    elif isinstance(obj, str):
        yield prefix, obj


def get_path(obj, path):
    import re
    for part in re.findall(r'[^.\[\]]+|\[\d+\]', path):
        if part.startswith('['):
            i = int(part[1:-1])
            if not isinstance(obj, list) or i >= len(obj):
                return None
            obj = obj[i]
        else:
            if not isinstance(obj, dict) or part not in obj:
                return None
            obj = obj[part]
    return obj


def set_path(obj, path, value, template):
    import re, copy
    parts = re.findall(r'[^.\[\]]+|\[\d+\]', path)
    cur, tmpl = obj, template
    for n, part in enumerate(parts):
        last = n == len(parts) - 1
        key = int(part[1:-1]) if part.startswith('[') else part
        tmpl = tmpl[key]
        if last:
            cur[key] = value
            return
        if isinstance(cur, list):
            while len(cur) <= key:
                cur.append(None)
        if (cur[key] if isinstance(cur, list) else cur.get(key)) is None:
            cur[key] = blank(tmpl)
        cur = cur[key]


def blank(t):
    if isinstance(t, dict):
        return {k: blank(v) for k, v in t.items()}
    if isinstance(t, list):
        return [blank(v) for v in t]
    return t if t in ('p', 'ul') else ''


SKIP = {'meta.reviewed'}


def export(path):
    en = json.loads((SRC / 'en.json').read_text(encoding='utf-8'))
    wb = Workbook()
    wb.remove(wb.active)
    for lang, name in LANGS.items():
        f = SRC / f'{lang}.json'
        tr = json.loads(f.read_text(encoding='utf-8')) if f.exists() else {}
        ws = wb.create_sheet(name)
        ws.append(['Key', 'English', f'{name} translation', 'Reviewer comment'])
        for c in ws[1]:
            c.font = Font(bold=True, color='FFFFFF')
            c.fill = PatternFill('solid', fgColor='188275')
        for key, en_val in flatten(en):
            if key in SKIP or not en_val.strip():
                continue
            if key.startswith('data.partners') and key.endswith(('[0]',)) and en_val in ('p', 'ul'):
                continue  # block markers, not text
            ws.append([key, en_val, get_path(tr, key) or '', ''])
        ws.column_dimensions['A'].width = 30
        ws.column_dimensions['B'].width = 70
        ws.column_dimensions['C'].width = 70
        ws.column_dimensions['D'].width = 30
        for row in ws.iter_rows(min_row=2):
            for c in row[1:]:
                c.alignment = Alignment(wrap_text=True, vertical='top')
        ws.freeze_panes = 'C2'
    wb.save(path)
    print('wrote', path)


def do_import(path):
    en = json.loads((SRC / 'en.json').read_text(encoding='utf-8'))
    wb = load_workbook(path)
    for lang, name in LANGS.items():
        if name not in wb.sheetnames:
            continue
        f = SRC / f'{lang}.json'
        tr = json.loads(f.read_text(encoding='utf-8')) if f.exists() else {'meta': {}, 'ui': {}, 'html': {}, 'attr': {}, 'data': {}}
        changed = 0
        for key, _en, value, *_ in wb[name].iter_rows(min_row=2, values_only=True):
            if not key or value is None or not str(value).strip():
                continue
            value = str(value).strip()
            if get_path(tr, key) != value:
                set_path(tr, key, value, en)
                changed += 1
        f.write_text(json.dumps(tr, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(f'{lang}: {changed} change(s) imported')


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    target = sys.argv[2] if len(sys.argv) > 2 else str(ROOT / 'translations_review.xlsx')
    if cmd == 'export':
        export(target)
    elif cmd == 'import':
        do_import(target)
    else:
        print(__doc__)

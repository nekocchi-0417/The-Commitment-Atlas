"""Import the supplied historical tracker without inferring values in unmerged blanks.

Usage: python3 scripts/sync-historical-workbook.py /path/to/source.xlsx
The workbook is read-only. Existing record IDs and public URLs are preserved.
"""
import collections
import copy
import hashlib
import json
from pathlib import Path
import re
import sys
import xml.etree.ElementTree as ET
import zipfile

ROOT = Path(__file__).resolve().parents[1]
NS = {'s': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
SOURCE_URL = 'https://docs.google.com/spreadsheets/d/1TUzO8nwQbe-9XPm_W4WxT9yAbb6cptCE/edit'
FIELDS = ['sectorLabel', 'title', 'issuer', 'actorType', 'instrument', 'instrumentType',
          'status', 'quote', 'pinpoint', 'source', 'type', 'trigger', 'precision',
          'threshold', 'parent', 'scope', 'binding', 'parties', 'verifier', 'access',
          'consequence', 'breaches', 'origin', 'initiator', 'analogue', 'transfer',
          'limit', 'proposedAIRedLine']
NEW_UIDS = {'RL-03-03': 'record-15', 'RL-03-05': 'record-17', 'RL-03-06': 'record-18',
            **{f'RL-04-{i:02}': f'record-{18+i:02}' for i in range(1, 7)},
            'RL-10-06': 'record-64', 'RL-10-07': 'record-65'}

def col(i):
    s = ''
    while i:
        i, r = divmod(i - 1, 26)
        s = chr(65 + r) + s
    return s

def read_workbook(path):
    with zipfile.ZipFile(path) as z:
        strings = [''.join(n.itertext()) for n in ET.fromstring(z.read('xl/sharedStrings.xml'))]
        rels = {r.attrib['Id']: r.attrib['Target'].lstrip('/')
                for r in ET.fromstring(z.read('xl/_rels/workbook.xml.rels'))}
        sheets = {}
        for sheet in ET.fromstring(z.read('xl/workbook.xml')).find('s:sheets', NS):
            target = rels[sheet.attrib['{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id']]
            if not target.startswith('xl/'):
                target = 'xl/' + target
            xml = ET.fromstring(z.read(target))
            cells = {}
            for cell in xml.findall('s:sheetData/s:row/s:c', NS):
                value = cell.find('s:v', NS)
                value = (value.text or '') if value is not None else ''
                kind = cell.attrib.get('t')
                if kind == 's':
                    value = strings[int(value)] if value else ''
                elif kind == 'inlineStr':
                    value = ''.join(cell.find('s:is', NS).itertext())
                elif value and kind == 'b':
                    value = value == '1'
                elif value and kind not in ('str', 'e'):
                    value = float(value) if '.' in value else int(value)
                cells[cell.attrib['r']] = value
            inherited = {}
            for merged in xml.findall('s:mergeCells/s:mergeCell', NS):
                start, end = merged.attrib['ref'].split(':')
                c1, r1 = re.fullmatch(r'([A-Z]+)(\d+)', start).groups()
                c2, r2 = re.fullmatch(r'([A-Z]+)(\d+)', end).groups()
                if c1 != c2:
                    raise ValueError('Unexpected multi-column merge: ' + merged.attrib['ref'])
                for row in range(int(r1) + 1, int(r2) + 1):
                    dest = c1 + str(row)
                    cells[dest] = cells.get(start, '')
                    inherited[dest] = start
            sheets[sheet.attrib['name']] = (cells, inherited)
        return sheets

def main(path):
    sheets = read_workbook(path)
    cells, inherited = sheets['Red lines (precedents)']
    headers = [cells[col(i) + '1'] for i in range(1, 29)]
    old = json.loads((ROOT / 'data/atlas.json').read_text())
    by_title = {}
    for record in old['records']:
        for title in [record['title'], record.get('originalTitle'), record.get('raw', {}).get('title')]:
            if title:
                by_title[title.strip()] = record
    verification, _ = sheets['Verification log']
    log_ids = {str(v).strip(): verification.get('A' + re.sub(r'\D', '', k))
               for k, v in verification.items() if re.fullmatch(r'B\d+', k) and v}
    source_rows, records, changes = [], [], []
    row_numbers = sorted(int(k[1:]) for k, v in cells.items()
                         if re.fullmatch(r'B\d+', k) and int(k[1:]) > 1 and v)
    for number in row_numbers:
        values = {key: str(cells.get(col(i) + str(number), '')).strip()
                  for i, key in enumerate(FIELDS, 1)}
        previous = by_title.get(values['title'])
        record_id = previous['id'] if previous else log_ids.get(values['title'])
        if not record_id:
            raise ValueError('No stable ID match: ' + values['title'])
        uid = previous['uid'] if previous else NEW_UIDS[record_id]
        source_row = {'row': number, 'id': record_id, 'uid': uid, 'values': values,
                      'inherited': {key: inherited[col(i)+str(number)] for i, key in enumerate(FIELDS, 1)
                                    if col(i)+str(number) in inherited}}
        source_rows.append(source_row)
        record = {**values, 'id': record_id, 'uid': uid, 'sector': values['sectorLabel'].split(':')[0],
                  'sourceRow': number, 'sourceSheet': 'Red lines (precedents)',
                  'originalTitle': values['title'], 'raw': copy.deepcopy(values),
                  'inherited': list(source_row['inherited']), 'flags': [],
                  'verified': None, 'review': 'Imported from supplied tracker; no new source verification'}
        # Keep two already approved display corrections; preserve source wording in raw and CSV.
        if uid == 'record-06':
            record['displayTitle'] = 'IAEA significant quantities: reference amounts for safeguards detection goals'
            record['editorialNote'] = 'The source short name describes a prohibition on holding nuclear material. Its scope and quotation instead describe an inspection-goal reference amount; it is not a possession ban.'
        if uid == 'record-01':
            record['displayLimit'] = 'Incentives to share or openly release AI models may differ from states’ incentives to restrict nuclear weapons. This analogy does not establish how any particular country currently behaves.'
            record['editorialNote'] = 'The previously reviewed limitation is retained in the display; the source wording remains available in the exported source fields.'
        records.append(record)
        if previous and previous.get('citationLabel'):
            record['citationLabel'] = previous['citationLabel']
        changes.append({'uid': uid, 'id': record_id, 'row': number, 'added': previous is None,
                        'changedFields': [k for k in FIELDS if not previous or values[k] != previous.get(k, '')]})
    counts = collections.Counter(r['sector'] for r in records)
    sectors = []
    for sector_id in sorted(counts):
        sector = next((copy.deepcopy(s) for s in old['sectors'] if s['id'] == sector_id), None)
        if sector is None:
            sector = {'id': sector_id, 'name': 'Conventional weapons', 'short': 'Conventional weapons',
                      'refs': [], 'featured': [], 'core': True}
        sector['count'] = counts[sector_id]
        sector.pop('checked', None)
        sector.pop('queries', None)
        sectors.append(sector)
    imported = {'source': SOURCE_URL, 'sheet': 'Red lines (precedents)',
                'sourceModified': '2026-12-09T15:25:22.462Z', 'importedOn': '2026-12-10',
                'sha256': hashlib.sha256(Path(path).read_bytes()).hexdigest(),
                'columns': dict(zip(FIELDS, headers)), 'rows': source_rows}
    old['records'] = records
    old['sectors'] = sectors
    old['meta'].update({'snapshot': '2026-12-10', 'workbookModified': imported['sourceModified'],
                        'workbook': SOURCE_URL, 'sourceSheet': imported['sheet'],
                        'scope': 'All 43 populated historical records across seven sectors in the supplied tracker.',
                        'expectedHistoricalCount': len(records), 'expectedSectors': sorted(counts),
                        'sourceSnapshot': 'historical-source-2026-12-10.json',
                        'sourceColumns': imported['columns'],
                        'editorialRevision': '2026-12-10-source-sync',
                        'sourceNote': 'All 28 source columns imported; only explicit merged cells inherit values. Existing IDs retained. Two prior display corrections retained separately from exact source fields. Import is not a new primary-source verification.'})
    old['meta'].pop('corrections', None)
    old['meta']['interfaceRevision'] = '2026-12-10-seven-sectors'
    manifest = {k: v for k, v in imported.items() if k not in ('rows', 'columns')}
    manifest.update({'count': len(records), 'sectorCounts': dict(counts), 'changes': changes,
                     'displayCorrections': {r['uid']: r['editorialNote'] for r in records if 'editorialNote' in r}})
    for name, data in [('atlas.json', old), ('historical-source-2026-12-10.json', imported),
                       ('historical-sync-2026-12-10.json', manifest)]:
        (ROOT / 'data' / name).write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps({'records': len(records), 'added': sum(c['added'] for c in changes),
                      'sectorCounts': dict(counts), 'updatedExisting': sum(bool(c['changedFields']) and not c['added'] for c in changes)}))

if __name__ == '__main__':
    main(sys.argv[1])

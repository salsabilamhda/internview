import json
import openpyxl
import re

# 1. Load existing seed
with open('src/lib/data/industries-seed.json', 'r', encoding='utf-8') as f:
    existing = json.load(f)

# 2. Load Excel file
excel_file = 'Rekap Validasi untuk Pelaporan Magang Semester 7 JTI 2026_2027.xlsx'
wb = openpyxl.load_workbook(excel_file, data_only=True)
ws = wb['FIX']
header = [cell for cell in next(ws.iter_rows(values_only=True))]
col_idx = header.index('nama_perusahaan')

raw_names = []
for row in ws.iter_rows(min_row=2, values_only=True):
    val = row[col_idx]
    if val:
        c = str(val).strip()
        if c and c.lower() != 'none':
            raw_names.append(c)

def clean_company_name(name):
    # Remove trailing dots, commas, spaces
    name = re.sub(r'[\.\,\s]+$', '', name)
    # Mapping selected by user
    mappings = {
        'PT. Sarasatya Agilty Innovation': 'PT. Sarastya Agility Innovations',
        'Sarastya Agility': 'PT. Sarastya Agility Innovations',
        'Himana Hotel': 'The Himana Hotel Malang & Mall Malang City Point',
        'PT. Japfa Comfeed Indonesia .Tbk': 'PT. Japfa Comfeed Indonesia Tbk',
        'PT. Indoprima Gemilang': 'PT. Indoprima Gemilang',
        'PT. Naraya Telematika': 'PT. Naraya Telematika',
    }
    return mappings.get(name, name)

cleaned_excel_companies = sorted(list(set(clean_company_name(n) for n in raw_names)))

def norm_key(s):
    s = s.lower()
    s = re.sub(r'\b(pt|cv|persero|tbk)\b', '', s)
    s = re.sub(r'[^a-z0-9]', '', s)
    return s

existing_by_norm = {}
existing_by_exact = {}
for item in existing:
    if item['name'] == 'Lainnya / Perlu Kurasi':
        continue
    existing_by_exact[item['name'].lower()] = item
    k = norm_key(item['name'])
    if k not in existing_by_norm:
        existing_by_norm[k] = item

active_list = []
matched_existing_ids = set()
new_id_idx = 1000

for comp in cleaned_excel_companies:
    if comp.lower() in existing_by_exact:
        orig = existing_by_exact[comp.lower()]
        item_id = orig['id']
        matched_existing_ids.add(item_id)
    else:
        k = norm_key(comp)
        if k in existing_by_norm:
            orig = existing_by_norm[k]
            item_id = orig['id']
            matched_existing_ids.add(item_id)
        else:
            new_id_idx += 1
            item_id = f'22222222-0000-0000-0000-{new_id_idx:012d}'
    
    active_list.append({
        'id': item_id,
        'name': comp,
        'is_recent': True
    })

active_list = sorted(active_list, key=lambda x: x['name'].lower())

other_list = []
for item in existing:
    if item['name'] == 'Lainnya / Perlu Kurasi':
        continue
    if item['id'] not in matched_existing_ids:
        k = norm_key(item['name'])
        if any(norm_key(a['name']) == k for a in active_list):
            continue
        other_list.append({
            'id': item['id'],
            'name': item['name'],
            'is_recent': False
        })

other_list = sorted(other_list, key=lambda x: x['name'].lower())

merged_data = [
    {
        'id': '00000000-0000-0000-0000-000000000001',
        'name': 'Lainnya / Perlu Kurasi',
        'is_recent': False
    }
] + active_list + other_list

# Save merged JSON
with open('src/lib/data/industries-seed.json', 'w', encoding='utf-8') as f:
    json.dump(merged_data, f, ensure_ascii=False, indent=2)

print(f'Successfully updated src/lib/data/industries-seed.json with {len(merged_data)} companies.')

# Save seed.sql
sql_lines = [
    '-- ==============================================================================',
    '-- SISTEM PENGUMPULAN ULASAN MAGANG MAHASISWA JTI POLINEMA',
    f'-- Seed Data Master Industri Mitra Magang JTI Polinema (Total: {len(merged_data)} Industri)',
    '-- Termasuk 111 Mitra Aktif Terverifikasi dari Rekap Validasi Magang Semester 7 2026/2027',
    '-- ==============================================================================',
    '',
    "-- 1. Placeholder khusus untuk opsi 'Lainnya / Perlu Kurasi'",
    'INSERT INTO industries (name) VALUES',
    "('Lainnya / Perlu Kurasi')",
    'ON CONFLICT (name) DO NOTHING;',
    '',
    '-- 2. Mitra Aktif Terverifikasi Semester 7 2026/2027 (111 Perusahaan)',
    'INSERT INTO industries (name) VALUES'
]

def escape_sql(s):
    return s.replace("'", "''")

act_sqls = ["('" + escape_sql(x['name']) + "')" for x in active_list]
sql_lines.append(',\n'.join(act_sqls))
sql_lines.append('ON CONFLICT (name) DO NOTHING;')
sql_lines.append('')
sql_lines.append('-- 3. Daftar Seluruh Industri Mitra Kerjasama & MoU Lainnya')
sql_lines.append('INSERT INTO industries (name) VALUES')
oth_sqls = ["('" + escape_sql(x['name']) + "')" for x in other_list]
sql_lines.append(',\n'.join(oth_sqls))
sql_lines.append('ON CONFLICT (name) DO NOTHING;')
sql_lines.append('')

with open('supabase/seed.sql', 'w', encoding='utf-8') as f:
    f.write('\n'.join(sql_lines))

print(f'Successfully updated supabase/seed.sql.')

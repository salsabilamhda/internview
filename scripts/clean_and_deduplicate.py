import json
import openpyxl
import re

# 1. Load Excel file (source of truth for 2026/2027)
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
    name = re.sub(r'[\.\,\s]+$', '', name)
    mappings = {
        'PT. Sarasatya Agilty Innovation': 'PT. Sarastya Agility Innovations',
        'Sarastya Agility': 'PT. Sarastya Agility Innovations',
        'Himana Hotel': 'The Himana Hotel Malang & Mall Malang City Point',
        'The Himana Hotel & Mall Malang City Point': 'The Himana Hotel Malang & Mall Malang City Point',
        'PT. Japfa Comfeed Indonesia .Tbk': 'PT. Japfa Comfeed Indonesia Tbk',
        'PT. Indoprima Gemilang': 'PT. Indoprima Gemilang',
        'PT. Naraya Telematika': 'PT. Naraya Telematika',
        'PLN UP3 PONOROGO': 'PT. PLN (Persero) UP3 Ponorogo',
        'PLN Ponorogo': 'PT. PLN (Persero) UP3 Ponorogo',
        'PT. PLN Ponorogo': 'PT. PLN (Persero) UP3 Ponorogo',
        'PLN NUSANTARA POWER UP PAITON': 'PT. PLN Nusantara Power UP Paiton',
    }
    return mappings.get(name, name)

cleaned_excel = sorted(list(set(clean_company_name(n) for n in raw_names)))

# 2. Load original historical seed (883 items)
# We can load the previous seed or read from a backup/clean list
with open('src/lib/data/industries-seed.json', 'r', encoding='utf-8') as f:
    current_seed = json.load(f)

# Helper to normalize for deduplication
def canonical_key(name):
    s = name.lower()
    s = re.sub(r'[\.\,\(\)\-\/\&]', ' ', s)
    tokens = s.split()
    stop = {'pt', 'cv', 'ud', 'persero', 'tbk', 'ltd', 'inc', 'corp', 'corporation', 'up', 'up3', 'uid', 'ulp', 'upt'}
    clean = [t for t in tokens if t not in stop]
    return ' '.join(clean)

# Explicit manual alias dictionary to merge historical duplicates into the best name
manual_alias = {
    'kan & mofars': 'KAN & MOFARS',
    'kan mofars': 'KAN & MOFARS',
    'markija berdaya bersama': 'PT Markija Berdaya Bersama',
    'pt markija berdaya bersama': 'PT Markija Berdaya Bersama',
    'pt bisi international tbk': 'PT Bisi International Tbk',
    'pt bisi international tbk.': 'PT Bisi International Tbk',
    'pt enigma cipta humanika': 'PT. Enigma Cipta Humanika',
    'pt. enigma cipta humanika': 'PT. Enigma Cipta Humanika',
    'pln up3 ponorogo': 'PT. PLN (Persero) UP3 Ponorogo',
    'pln ponorogo': 'PT. PLN (Persero) UP3 Ponorogo',
    'pt. pln ponorogo': 'PT. PLN (Persero) UP3 Ponorogo',
    'pln nusantara power up paiton': 'PT. PLN Nusantara Power UP Paiton',
    'pt. pln nusantara power up paiton': 'PT. PLN Nusantara Power UP Paiton',
    'oyitok group malang': 'Oyitok Group',
    'oyitok group': 'Oyitok Group',
    'pt cmlabs indonesia digital': 'PT. CMLABS Digital Indonesia',
    'pt. cmlabs digital indonesia': 'PT. CMLABS Digital Indonesia',
    'pt. peruri wira timur (peruri)': 'PT. Peruri Wira Timur',
    'pt. peruri wira timur': 'PT. Peruri Wira Timur',
    'ariverse studio (pt. studio karya semesta)': 'PT. Studio Karya Semesta',
    'pt. studio karya semesta': 'PT. Studio Karya Semesta',
    'pt surabaya industrial estate rungkut': 'PT. Surabaya Industrial Estate Rungkut (SIER)',
    'pt. surabaya industrial estate rungkut (sier)': 'PT. Surabaya Industrial Estate Rungkut (SIER)',
    'the himana hotel & mall malang city point': 'The Himana Hotel Malang & Mall Malang City Point',
    'the himana hotel malang & mall malang city point': 'The Himana Hotel Malang & Mall Malang City Point',
    'hotel atria': 'Atria Hotel Malang',
    'atria hotel malang': 'Atria Hotel Malang',
    'badan penyelenggara jaminan kesehatan (bpjs)': 'Badan Penyelenggara Jaminan Sosial Kesehatan (BPJS)',
    'badan penyelenggara jaminan sosial kesehatan, bpjs': 'Badan Penyelenggara Jaminan Sosial Kesehatan (BPJS)',
    'persatuan insinyur indonesia': 'Persatuan Insinyur Indonesia (PII)',
    'persatuan insinyur indonesia (pii)': 'Persatuan Insinyur Indonesia (PII)',
    'pt anugerah total solusi': 'PT Anugerah Total Solusi (ATS)',
    'pt anugerah total solusi ( ats)': 'PT Anugerah Total Solusi (ATS)',
    'smk widyagama': 'SMK Widyagama Malang',
    'smk widyagama malang': 'SMK Widyagama Malang',
}

# Build active list (from cleaned_excel)
active_items = []
active_canon_keys = set()
new_id_counter = 1000

for name in cleaned_excel:
    canon = canonical_key(name)
    # Check if manual alias applies
    clean_name = manual_alias.get(name.lower(), manual_alias.get(canon, name))
    canon = canonical_key(clean_name)
    
    if canon in active_canon_keys:
        continue
    
    active_canon_keys.add(canon)
    new_id_counter += 1
    active_items.append({
        'id': f'22222222-0000-0000-0000-{new_id_counter:012d}',
        'name': clean_name,
        'is_recent': True
    })

active_items = sorted(active_items, key=lambda x: x['name'].lower())

# Build other list
other_items = []
other_canon_keys = set()
other_id_counter = 2000

for item in current_seed:
    if item['name'] == 'Lainnya / Perlu Kurasi':
        continue
    
    orig_name = item['name'].strip()
    canon = canonical_key(orig_name)
    clean_name = manual_alias.get(orig_name.lower(), manual_alias.get(canon, orig_name))
    canon = canonical_key(clean_name)
    
    # If already in active_items or already added in other_items, skip!
    if canon in active_canon_keys or canon in other_canon_keys:
        continue
    
    other_canon_keys.add(canon)
    other_id_counter += 1
    other_items.append({
        'id': f'11111111-0000-0000-0000-{other_id_counter:012d}',
        'name': clean_name,
        'is_recent': False
    })

other_items = sorted(other_items, key=lambda x: x['name'].lower())

final_dataset = [
    {
        'id': '00000000-0000-0000-0000-000000000001',
        'name': 'Lainnya / Perlu Kurasi',
        'is_recent': False
    }
] + active_items + other_items

print(f'Total Active (Recent 2026/2027): {len(active_items)}')
print(f'Total Other Partners: {len(other_items)}')
print(f'Total Final Dataset (including Lainnya): {len(final_dataset)}')

# Check PLN in final dataset
pln_in_final = [x for x in final_dataset if 'ponorogo' in x['name'].lower()]
print('Ponorogo in final dataset:', pln_in_final)

# Save to JSON
with open('src/lib/data/industries-seed.json', 'w', encoding='utf-8') as f:
    json.dump(final_dataset, f, ensure_ascii=False, indent=2)

print('Saved to src/lib/data/industries-seed.json.')

# Generate seed.sql
def escape_sql(s):
    return s.replace("'", "''")

sql_lines = [
    '-- ==============================================================================',
    '-- SISTEM PENGUMPULAN ULASAN MAGANG MAHASISWA JTI POLINEMA',
    f'-- Seed Data Master Industri Mitra Magang JTI Polinema (Total: {len(final_dataset)} Industri Bersih)',
    '-- Termasuk 111 Mitra Aktif Terverifikasi dari Rekap Validasi Magang Semester 7 2026/2027',
    '-- Bebas dari data duplikat, variasi penulisan, dan typo',
    '-- ==============================================================================',
    '',
    '-- 0. Bersihkan data industri lama agar tidak ada entitas duplikat / variasi penulisan lama',
    'TRUNCATE TABLE industries CASCADE;',
    '',
    "-- 1. Placeholder khusus untuk opsi 'Lainnya / Perlu Kurasi'",
    'INSERT INTO industries (name) VALUES',
    "('Lainnya / Perlu Kurasi')",
    'ON CONFLICT (name) DO NOTHING;',
    '',
    f'-- 2. Mitra Aktif Terverifikasi Semester 7 2026/2027 ({len(active_items)} Perusahaan)',
    'INSERT INTO industries (name) VALUES'
]

act_sqls = ["('" + escape_sql(x['name']) + "')" for x in active_items]
sql_lines.append(',\n'.join(act_sqls))
sql_lines.append('ON CONFLICT (name) DO NOTHING;')
sql_lines.append('')
sql_lines.append(f'-- 3. Daftar Seluruh Industri Mitra Kerjasama & MoU Lainnya ({len(other_items)} Perusahaan)')
sql_lines.append('INSERT INTO industries (name) VALUES')
oth_sqls = ["('" + escape_sql(x['name']) + "')" for x in other_items]
sql_lines.append(',\n'.join(oth_sqls))
sql_lines.append('ON CONFLICT (name) DO NOTHING;')
sql_lines.append('')

with open('supabase/seed.sql', 'w', encoding='utf-8') as f:
    f.write('\n'.join(sql_lines))

print('Saved to supabase/seed.sql.')

import json
import re
from collections import defaultdict

with open('src/lib/data/industries-seed.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

# Let's inspect all items
print('Total items in industries-seed.json:', len(items))

def get_base_name(name):
    s = name.strip()
    # Normalize common prefixes/suffixes
    # remove PT, CV, UD, dll
    s = re.sub(r'^(PT\.|PT|CV\.|CV|UD\.|UD)\s*', '', s, flags=re.IGNORECASE)
    # remove trailing (Persero), Tbk, etc.
    s = re.sub(r'[\s\.\,]+(Persero|Tbk|Ltd|Inc)[\s\.\,]*', '', s, flags=re.IGNORECASE)
    s = re.sub(r'\s*\((Persero|Tbk)\)', '', s, flags=re.IGNORECASE)
    # remove extra punctuation and spacing
    s = re.sub(r'[^\w\s]', ' ', s)
    s = re.sub(r'\s+', ' ', s).strip().lower()
    return s

groups = defaultdict(list)
for x in items:
    if x['name'] == 'Lainnya / Perlu Kurasi':
        continue
    base = get_base_name(x['name'])
    groups[base].append(x)

duplicates = {k: v for k, v in groups.items() if len(v) > 1}
print(f'Total duplicate groups in industries-seed.json: {len(duplicates)}')
for k, v in sorted(duplicates.items(), key=lambda x: -len(x[1])):
    print(f'Group "{k}":')
    for item in v:
        print(f'   - "{item["name"]}" (recent={item.get("is_recent", False)}, id={item["id"]})')

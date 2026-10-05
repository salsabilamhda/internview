import urllib.request
import json
import re
from collections import defaultdict

url = 'https://haabqknjapjzxwuparuu.supabase.co/rest/v1/industries?select=*&order=name.asc'
headers = {
    'apikey': 'sb_publishable_5-qrhbDuJo6i8wOdHKbLVw_3kED_De_',
    'Authorization': 'Bearer sb_publishable_5-qrhbDuJo6i8wOdHKbLVw_3kED_De_'
}

req = urllib.request.Request(url, headers=headers)
with urllib.request.urlopen(req) as resp:
    data = json.loads(resp.read().decode('utf-8'))

print(f'Total records in Supabase: {len(data)}')

def normalize_name(s):
    s = s.lower()
    # remove punctuation
    s = re.sub(r'[\.\,\(\)\-\/\&]', ' ', s)
    tokens = s.split()
    # stop words for entity types
    stop = {'pt', 'cv', 'persero', 'tbk', 'ltd', 'inc', 'corp', 'corporation'}
    clean_tokens = [t for t in tokens if t not in stop]
    return ' '.join(clean_tokens)

groups = defaultdict(list)
for item in data:
    norm = normalize_name(item['name'])
    groups[norm].append(item)

duplicates = {k: v for k, v in groups.items() if len(v) > 1 and k != ''}

print(f'Total duplicate groups found by entity prefix/punctuation: {len(duplicates)}')
for k, v in sorted(duplicates.items(), key=lambda x: -len(x[1])):
    print(f'=== Group: "{k}" ({len(v)} entries) ===')
    for item in v:
        print(f'  - "{item["name"]}" (ID: {item["id"]})')

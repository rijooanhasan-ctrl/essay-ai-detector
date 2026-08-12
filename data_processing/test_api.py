import urllib.request
import json

payload = {
    "text": "Furthermore this project was highly successful and benefited many people in our community. In today digital age computer science is essential. I have developed a strong passion throughout my academic journey."
}
data = json.dumps(payload).encode()
req = urllib.request.Request(
    "http://127.0.0.1:8000/api/detect",
    data=data,
    headers={"Content-Type": "application/json"}
)
with urllib.request.urlopen(req) as r:
    result = json.loads(r.read())

stats = result["overall_stats"]
print(f"Status: OK")
print(f"Total Sentences: {stats['total_sentences']}")
print(f"Flagged Sentences: {stats['flagged_sentences']}")
print(f"is_fixture: {result['is_fixture']}")
print(f"Avg Perplexity: {stats['average_perplexity']}")
for s in result["sentences"]:
    flag = "[FLAGGED]" if s["is_flagged"] else "[  OK   ]"
    print(f"  {flag} prob={s['probability']:.2f}  \"{s['sentence'][:60]}...\"")

"""Build the chatbot knowledge base: context/*.md -> kb/kb-chunks.json.

Chunks each MD file by ##/### headings, computes per-chunk TF keyword vectors
(top 40 keywords) and a global IDF table, then writes a JSON index the browser
chatbot uses for TF-IDF cosine retrieval. No embeddings, no vector DB —
same pattern as the assureai-dash RAG chatbot.

Run:  python build_kb.py
"""
from __future__ import annotations

import json
import math
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

BASE = Path(__file__).parent
CONTEXT_DIR = BASE / "context"
OUT = BASE / "kb" / "kb-chunks.json"

STOP_WORDS = {
    "a", "an", "the", "and", "or", "but", "in", "on", "at", "to", "for",
    "of", "with", "by", "from", "is", "are", "was", "were", "be", "been",
    "being", "have", "has", "had", "do", "does", "did", "will", "would",
    "could", "should", "may", "might", "can", "shall", "you", "your",
    "we", "our", "they", "their", "it", "its", "this", "that", "these",
    "those", "not", "no", "nor", "so", "if", "then", "than", "too",
    "very", "just", "about", "above", "after", "again", "all", "also",
    "any", "because", "before", "between", "both", "each", "few", "more",
    "most", "other", "some", "such", "only", "own", "same", "into",
    "over", "under", "up", "out", "off", "down", "here", "there",
    "when", "where", "why", "how", "which", "who", "whom", "what",
    "through", "during", "while", "use", "used", "using", "one", "two",
    "as", "per", "via", "also", "within", "across", "each", "every",
}

PRIORITY_BOOST = {"P0": 1.2, "P1": 1.0, "P2": 0.8}


def tokenize(text: str) -> list[str]:
    return [
        w for w in re.sub(r"[^a-z0-9\s-]", " ", text.lower()).split()
        if len(w) > 1 and w not in STOP_WORDS
    ]


def stem(word: str) -> str:
    if word.endswith("ing") and len(word) > 5:
        return word[:-3]
    if word.endswith("tion") and len(word) > 6:
        return word[:-4]
    if word.endswith("ment") and len(word) > 6:
        return word[:-4]
    if word.endswith("ness") and len(word) > 6:
        return word[:-4]
    if word.endswith("able") and len(word) > 6:
        return word[:-4]
    if word.endswith("s") and len(word) > 3 and not word.endswith("ss"):
        return word[:-1]
    if word.endswith("ed") and len(word) > 4:
        return word[:-2]
    if word.endswith("ly") and len(word) > 4:
        return word[:-2]
    return word


def split_chunks(content: str, source: str) -> list[dict]:
    lines = content.splitlines()
    chunks: list[dict] = []
    heading = source.replace(".md", "")
    current: list[str] = []
    start = 1

    def flush() -> None:
        text = "\n".join(current).strip()
        if not text:
            return
        if len(tokenize(text)) < 10:
            return
        chunks.append({"text": text, "heading": heading, "start": start})

    for i, line in enumerate(lines):
        if re.match(r"^#{2,3}\s+", line):
            flush()
            path = heading.split(" > ")[:2]
            section = re.sub(r"^#{2,3}\s+", "", line).strip()
            heading = " > ".join(path + [section])
            current = [line]
            start = i + 1
        else:
            current.append(line)
            if len([l for l in current if l.strip()]) > 40:
                flush()
                current = [line]
                start = i + 1
    flush()
    return chunks


def compute_tf(tokens: list[str]) -> dict[str, float]:
    tf: dict[str, int] = {}
    for t in tokens:
        s = stem(t)
        tf[s] = tf.get(s, 0) + 1
    m = max(tf.values(), default=1)
    return {k: v / m for k, v in tf.items()}


def compute_idf(all_chunks: list[dict]) -> dict[str, float]:
    n = len(all_chunks)
    df: dict[str, int] = {}
    for chunk in all_chunks:
        for term in set(chunk["tf"]):
            df[term] = df.get(term, 0) + 1
    return {t: math.log((n + 1) / (c + 1)) + 1 for t, c in df.items()}


def main() -> int:
    files = sorted(CONTEXT_DIR.glob("*.md"))
    if not files:
        print("[build-kb] ERROR: no .md files in context/", file=sys.stderr)
        return 1

    print(f"[build-kb] Building KB from {len(files)} context files…")
    all_chunks: list[dict] = []
    cid = 0
    for path in files:
        source = path.name
        priority = "P0" if source in ("digital-onboarding.md", "zenarc.md") else "P1"
        chunks = split_chunks(path.read_text(encoding="utf-8"), source)
        print(f"[build-kb]   {source}: {len(chunks)} chunks (priority {priority})")
        for c in chunks:
            tf = compute_tf(tokenize(c["text"]))
            keywords = {t: round(s, 2) for t, s in sorted(tf.items(), key=lambda x: -x[1])[:40]}
            all_chunks.append({
                "id": f"kb-{cid:03d}",
                "source": source,
                "section": c["heading"],
                "content": c["text"],
                "keywords": keywords,
                "tf": tf,
                "boost": PRIORITY_BOOST[priority],
            })
            cid += 1

    idf = compute_idf(all_chunks)
    output = {
        "version": 1,
        "builtAt": datetime.now(timezone.utc).isoformat(),
        "totalChunks": len(all_chunks),
        "chunks": [{k: v for k, v in c.items() if k != "tf"} for c in all_chunks],
        "globalIdf": idf,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(output, indent=2), encoding="utf-8")
    print(f"[build-kb] Wrote {len(all_chunks)} chunks to {OUT.relative_to(BASE)}")
    print(f"[build-kb] Vocabulary: {len(idf)} terms")
    return 0


if __name__ == "__main__":
    sys.exit(main())

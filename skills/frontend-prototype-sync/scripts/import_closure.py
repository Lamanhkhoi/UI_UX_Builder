"""Import closure of JS/JSX roots in a source tree, compared against a second tree.

Usage: python import_closure.py <src_root> <dst_root> <out_list> <root1> [root2 ...]
  src_root  e.g. <scratch>/app_snapshot/client/src   (the standard)
  dst_root  e.g. C:/path/Prototype/src                (the copy to update)
  roots     paths relative to src_root, e.g. pages/RecipeListPage.jsx
Prints NEW (missing in dst), DIFF (content differs, CRLF-normalised), SAME count,
external packages; writes the full closure (one path per line, LF) to out_list.
Only relative imports are followed; bare imports are reported as external.
"""
import os
import re
import sys

S, P, OUT, *roots = sys.argv[1:]
rx = re.compile(r"""(?:import|export)\s[^'"]*?from\s*['"]([^'"]+)['"]|import\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]""")


def resolve(base, spec):
    p = os.path.normpath(os.path.join(os.path.dirname(base), spec)).replace(os.sep, '/')
    for c in [p, p + '.jsx', p + '.js', p + '/index.js', p + '/index.jsx']:
        if os.path.isfile(os.path.join(S, c)):
            return c
    return None


seen, stack, ext = set(), list(roots), {}
while stack:
    f = stack.pop()
    if f in seen:
        continue
    seen.add(f)
    if not f.endswith(('.js', '.jsx')):
        continue
    for m in rx.finditer(open(os.path.join(S, f), encoding='utf8').read()):
        spec = next(g for g in m.groups() if g)
        if spec.startswith('.'):
            r = resolve(f, spec)
            if r:
                stack.append(r)
            else:
                print('UNRESOLVED', f, spec)
        else:
            key = '/'.join(spec.split('/')[:2]) if spec.startswith('@') else spec.split('/')[0]
            ext.setdefault(key, set()).add(f)


def norm(path):
    return open(path, 'rb').read().replace(b'\r\n', b'\n')


new = [f for f in sorted(seen) if not os.path.exists(os.path.join(P, f))]
diff = [f for f in sorted(seen) if f not in new and norm(os.path.join(P, f)) != norm(os.path.join(S, f))]
print('TOTAL', len(seen), '| NEW', len(new), '| DIFF', len(diff), '| SAME', len(seen) - len(new) - len(diff))
for x in new:
    print('  +', x)
for x in diff:
    print('  ~', x)
print('EXTERNAL', sorted(ext))
with open(OUT, 'w', newline='\n') as fh:
    fh.write('\n'.join(sorted(seen)))

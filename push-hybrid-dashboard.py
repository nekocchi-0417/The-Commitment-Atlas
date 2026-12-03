#!/usr/bin/env python3
"""Publish the reviewed hybrid update; run in the user's normal Terminal."""
import hashlib, json, shutil, subprocess, sys, tempfile
from pathlib import Path
REPO = 'nekocchi-0417/The-Commitment-Atlas'
BASE = '58a7f713234e914bae9a8023684ec31abfacac9f'
FILES = [{'path': 'HYBRID-NOTES.md', 'git_sha': '58ce09451b75aeb1d8d294d40769b4f8c5ee770d'}, {'path': 'README.md', 'git_sha': 'd10a97652d517005a0b96e0df05196f95af8cb04'}, {'path': 'data/historical-institution-links.json', 'git_sha': '124176974ae92b744e0542daa3f5a377bc22c7ff'}, {'path': 'data/institutional-research.json', 'git_sha': '3cc4ce027851fb877a1d8f64f2f22b590da4f88c'}, {'path': 'dist/app.js', 'git_sha': '2ce2089711d5d332cb7066c88c59ad915d122146'}, {'path': 'dist/index.html', 'git_sha': 'df62138dd7db0d5549001d65794d72a1f3b136c1'}, {'path': 'dist/institutional-data.js', 'git_sha': '1ff6f288d94b68180d857720ffcf5bab18376665'}, {'path': 'dist/institutional-data.json', 'git_sha': '265e80c95655eeedb72200c92e6797c7f413fdf1'}, {'path': 'dist/institutions.css', 'git_sha': '042a140fca7412d1c7680e8e448c1d74341d4f49'}, {'path': 'dist/institutions.js', 'git_sha': 'fa55bdcce14f971bf28b2377eda891739fc21c0c'}, {'path': 'output/commitment-atlas.html', 'git_sha': '36c917355bfb738d2fd697e7362a3776b48d2571'}, {'path': 'scripts/build.mjs', 'git_sha': 'e87957208a885324953016158cf1876ad50ef1a6'}, {'path': 'scripts/check.mjs', 'git_sha': 'd80b6efd01c33ba51259eaa6da44d21f120ba5d1'}, {'path': 'scripts/validate-institutions.mjs', 'git_sha': '8e3be168637432c436ff668e8893da3bc78019c7'}]

def run(args, cwd=None, capture=False):
    return subprocess.run(args, cwd=cwd, check=True, text=True,
                          stdout=subprocess.PIPE if capture else None).stdout

def main():
    here = Path(__file__).resolve().parent
    source = next((p for p in [here/'hybrid-dashboard', here.parent/'hybrid-dashboard']
                   if (p/'scripts/check.mjs').is_file()), None)
    if source is None:
        raise RuntimeError('Keep this script alongside the hybrid-dashboard folder.')
    for f in FILES:
        content = (source/f['path']).read_bytes()
        sha = hashlib.sha1(b'blob '+str(len(content)).encode()+b'\0'+content).hexdigest()
        if sha != f['git_sha']:
            raise RuntimeError('Reviewed file changed: '+f['path'])
    gh = shutil.which('gh') or '/opt/homebrew/bin/gh'
    node = shutil.which('node') or '/Users/yuezhang/.nvm/versions/node/v24.14.1/bin/node'
    account = json.loads(run([gh,'api','user','--jq','{login:.login,id:.id}'],capture=True))
    access = json.loads(run([gh,'api','repos/'+REPO,'--jq','.permissions'],capture=True))
    if not access or not access.get('push'):
        raise RuntimeError('The logged-in GitHub account does not have push access.')
    git = ['git','-c','credential.helper=','-c',
           'credential.https://github.com.helper=!'+gh+' auth git-credential']
    checkout = Path(tempfile.mkdtemp(prefix='commitment-atlas-publish-'))
    print('Preparing isolated checkout:', checkout, flush=True)
    run(git+['clone','--branch','main','--single-branch','https://github.com/'+REPO+'.git',str(checkout)])
    current = run(git+['rev-parse','HEAD'],cwd=checkout,capture=True).strip()
    if current != BASE:
        raise RuntimeError('Main changed since review. No files pushed. New head: '+current)
    for f in FILES:
        dest = checkout/f['path'];dest.parent.mkdir(parents=True,exist_ok=True)
        shutil.copy2(source/f['path'],dest)
    run([node,'scripts/build.mjs'],cwd=checkout)
    run([node,'scripts/check.mjs'],cwd=checkout)
    run(git+['add','--']+[f['path'] for f in FILES],cwd=checkout)
    run(git+['-c','user.name='+account['login'],'-c',
             'user.email='+str(account['id'])+'+'+account['login']+'@users.noreply.github.com',
             'commit','-m','Integrate institutional research and AI commitments into the Atlas'],cwd=checkout)
    # A normal fast-forward push rejects concurrent changes; never force-push.
    run(git+['push','origin','HEAD:main'],cwd=checkout)
    sha = run(git+['rev-parse','HEAD'],cwd=checkout,capture=True).strip()
    print('Pushed: https://github.com/'+REPO+'/commit/'+sha)
    print('Deployment status: https://github.com/'+REPO+'/actions')
    print('Dashboard: https://nekocchi-0417.github.io/The-Commitment-Atlas/')

if __name__ == '__main__':
    try:
        main()
    except (RuntimeError, OSError, subprocess.CalledProcessError) as error:
        print('Stopped:', error, file=sys.stderr)
        sys.exit(1)

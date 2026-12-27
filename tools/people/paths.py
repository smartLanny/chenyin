# where things are. WORK holds the downloads and what is made on the way; GAME is the folder with index.html and the scripts
import os
HERE=os.path.dirname(os.path.abspath(__file__))
WORK=os.path.abspath(os.environ.get('PEOPLE_WORK',os.path.join(HERE,'work')))+'/'
def _game():
    for d in(os.environ.get('GAME_SRC'),'../../docs','../../src'):
        if d:
            p=d if os.path.isabs(d) else os.path.join(HERE,d)
            if os.path.exists(os.path.join(p,'index.html')):return os.path.abspath(p)+'/'
    raise SystemExit('set GAME_SRC to the folder that holds index.html')
GAME=_game()
MHDATA=WORK+'makehuman-master/makehuman/data/'

# who is who: bodies and faces of the people of the game, mixed from the CC0 targets
def LR(d):
    o={}
    for k,v in d.items():
        if '/l-' in k:o[k]=v;o[k.replace('/l-','/r-')]=v
        else:o[k]=v
    return o
A=(('asian',1.),);AC=lambda c:(('asian',1-c),('caucasian',c))
CAST={
 # the duellist: lean, sharp jaw, long eyes, straight high nose
 'xun':dict(gender=.93,age=.52,muscle=.66,weight=.36,prop=.95,race=AC(.22),extra=LR({'eyebrows/eyebrows-angle-down':.45,'eyebrows/eyebrows-trans-down':.35,'eyes/l-eye-corner2-up':.55,'eyes/l-eye-height2-decr':.35,'eyes/l-eye-scale-incr':.22,'nose/nose-scale-vert-incr':.2,'nose/nose-width2-decr':.5,'nose/nose-width3-decr':.45,'nose/nose-greek-incr':.35,'nose/nose-point-up':.1,'chin/chin-triangle':.45,'chin/chin-prominent-incr':.3,'cheek/l-cheek-bones-incr':.5,'cheek/l-cheek-volume-decr':.35,'head/head-oval':.35,'mouth/mouth-scale-horiz-incr':.1,'torso/torso-scale-horiz-decr':.55,'measure/measure-shoulder-dist-decr':.6,'measure/measure-waist-circ-decr':.3,'armslegs/l-lowerarm-scale-horiz-decr':.30,'armslegs/l-lowerarm-scale-depth-decr':.30,'armslegs/l-lowerleg-scale-horiz-decr':.25,'armslegs/l-lowerleg-scale-depth-decr':.25,'armslegs/l-foot-scale-decr':.35})),
 'shi':dict(gender=1,age=.66,muscle=.98,weight=.66,prop=.7,race=AC(.12),extra=LR({'torso/torso-vshape-incr':.5,'torso/torso-scale-horiz-incr':.35,'neck/neck-scale-horiz-incr':.5,'head/head-square':.5,'nose/nose-scale-horiz-incr':.3,'chin/chin-width-incr':.4,'armslegs/l-hand-scale-incr':.3})),
 'jiang':dict(gender=.04,age=.53,muscle=.5,weight=.36,prop=1,race=AC(.25),extra=LR({'armslegs/l-hand-scale-incr':0.55,'armslegs/l-lowerarm-scale-vert-incr':0.2,'chin/chin-triangle':.45,'nose/nose-width2-decr':.45,'nose/nose-width3-decr':.5,'nose/nose-greek-incr':.3,'cheek/l-cheek-bones-incr':.45,'cheek/l-cheek-volume-decr':.3,'mouth/mouth-lowerlip-volume-incr':.25,'mouth/mouth-cupidsbow-incr':.3,'head/head-oval':.5,'neck/neck-scale-vert-incr':.15,'eyes/l-eye-corner2-up':.4})),
 'du':dict(gender=1,age=.74,muscle=.6,weight=.24,prop=.75,race=AC(.1),extra=LR({'armslegs/l-hand-scale-incr':0.1,'armslegs/l-lowerarm-scale-vert-incr':0.3,'cheek/l-cheek-volume-decr':.8,'cheek/l-cheek-bones-incr':.6,'eyes/l-eye-bag-incr':.6,'eyes/l-eye-height2-decr':.35,'eyebrows/eyebrows-trans-down':.4,'nose/nose-hump-incr':.5,'nose/nose-scale-vert-incr':.25,'head/head-rectangular':.3})),
 'zhu':dict(gender=.7,age=.5,muscle=.42,weight=.26,prop=.95,race=A,extra={}),
 'heng':dict(gender=1,age=.56,muscle=.72,weight=.34,prop=1,height=.62,race=AC(.2),extra=LR({'torso/torso-vshape-incr':.35,'neck/neck-scale-vert-incr':.25})),
 # the keeper of the lock: a temple god's face on a man
 'er':dict(gender=1,age=.56,muscle=.86,weight=.46,prop=.95,height=.6,race=AC(.3),extra=LR({'torso/torso-vshape-incr':.5,'eyebrows/eyebrows-angle-down':.8,'eyebrows/eyebrows-trans-down':.3,'eyes/l-eye-corner2-up':.8,'eyes/l-eye-scale-incr':.3,'nose/nose-width2-decr':.4,'nose/nose-greek-incr':.5,'nose/nose-scale-vert-incr':.25,'chin/chin-prominent-incr':.4,'chin/chin-width-incr':.25,'cheek/l-cheek-bones-incr':.5,'head/head-rectangular':.3,'mouth/mouth-angles-down':.4,'neck/neck-scale-horiz-incr':.2})),
 'ling':dict(gender=1,age=.6,muscle=.96,weight=.55,prop=.85,height=.6,race=AC(.15),extra=LR({'torso/torso-vshape-incr':.6,'neck/neck-scale-horiz-incr':.4,'head/head-square':.4})),
 'su':dict(gender=0,age=.49,muscle=.42,weight=.34,prop=1,race=AC(.12),extra=LR({'armslegs/l-hand-scale-incr':0.6,'armslegs/l-lowerarm-scale-vert-incr':0.35,'chin/chin-triangle':.3,'nose/nose-width3-decr':.4,'nose/nose-width2-decr':.3,'mouth/mouth-scale-horiz-decr':.15,'mouth/mouth-cupidsbow-incr':.25,'head/head-oval':.6,'eyes/l-eye-scale-incr':.35,'eyebrows/eyebrows-angle-up':.25,'cheek/l-cheek-volume-incr':.1,'neck/neck-scale-vert-incr':.12})),
 'wu':dict(gender=1,age=.6,muscle=.85,weight=.6,prop=.7,race=AC(.2),extra=LR({'eyebrows/eyebrows-angle-down':.3,'eyes/l-eye-bag-incr':.4,'nose/nose-hump-incr':.6})),
 'gao':dict(gender=1,age=.93,muscle=.52,weight=.2,prop=.9,height=.66,race=AC(.12),extra=LR({'armslegs/l-hand-scale-incr':0.35,'armslegs/l-lowerarm-scale-vert-incr':0.65,'cheek/l-cheek-volume-decr':.7,'cheek/l-cheek-bones-incr':.5,'nose/nose-hump-incr':.4,'eyes/l-eye-bag-incr':.5,'head/head-rectangular':.35})),
 'ding':dict(gender=1,age=.8,muscle=1,weight=.66,prop=.65,race=AC(.12),extra=LR({'torso/torso-vshape-incr':.7,'torso/torso-scale-horiz-incr':.5,'neck/neck-scale-horiz-incr':.6,'head/head-square':.5,'eyebrows/eyebrows-trans-down':.5,'chin/chin-width-incr':.4,'nose/nose-scale-horiz-incr':.3,'eyes/l-eye-bag-incr':.4,'armslegs/l-hand-scale-incr':.45})),
 'shang':dict(gender=1,age=.6,muscle=.55,weight=.3,prop=.8,race=A,extra=LR({'cheek/l-cheek-volume-decr':.5,'nose/nose-scale-vert-incr':.15,'mouth/mouth-angles-up':.4,'eyes/l-eye-corner2-down':.3,'head/head-rectangular':.35})),
 'jia':dict(gender=1,age=.68,muscle=.42,weight=.86,prop=.5,height=.42,race=A,extra=LR({'head/head-fat-incr':.45,'neck/neck-double-incr':.4,'stomach/stomach-pregnant-incr':.12,'mouth/mouth-angles-up':.6,'eyes/l-eye-height2-decr':.4,'nose/nose-volume-incr':.4})),
 'shan':dict(gender=0,age=.79,muscle=.45,weight=.38,prop=.8,race=A,extra=LR({'armslegs/l-hand-scale-incr':0.5,'armslegs/l-lowerarm-scale-vert-incr':0.65,'head/head-oval':.3,'cheek/l-cheek-bones-incr':.3,'mouth/mouth-angles-down':.15,'eyebrows/eyebrows-angle-up':.2})),
 'zhuz':dict(gender=1,age=.73,muscle=.95,weight=.55,prop=.7,race=AC(.1),extra=LR({'torso/torso-vshape-incr':.35,'head/head-square':.5,'nose/nose-scale-horiz-incr':.2,'eyebrows/eyebrows-trans-down':.4,'cheek/l-cheek-bones-incr':.35,'eyes/l-eye-bag-incr':.5,'armslegs/l-hand-scale-incr':.3})),
 'lao':dict(gender=1,age=.9,muscle=.5,weight=.28,prop=.7,height=.42,race=A,extra=LR({'armslegs/l-hand-scale-incr':0.25,'armslegs/l-lowerarm-scale-vert-incr':0.45,'cheek/l-cheek-volume-decr':.6,'eyes/l-eye-bag-incr':.6,'nose/nose-hump-incr':.25,'mouth/mouth-angles-up':.25,'cheek/l-cheek-bones-incr':.4})),
 # the ones who were never quite buried: thin, and still people
 'thin':dict(gender=.85,age=.6,muscle=.3,weight=.12,prop=.8,race=A,extra=LR({'cheek/l-cheek-volume-decr':1,'cheek/l-cheek-bones-incr':.6,'eyes/l-eye-bag-incr':.5})),
 'big':dict(gender=1,age=.62,muscle=.9,weight=.72,prop=.6,race=A,extra=LR({'torso/torso-scale-horiz-incr':.4,'neck/neck-scale-horiz-incr':.4})),
}
# eye to chin as a share of the height (or a pair: that, and how far the breadth follows). people .0625, the tall ones of the tale .058
HEADS={'xun':(.0630,.66),'heng':.0600,'er':.0602,'ling':.0606,'su':.0620,'gao':.0600,'ding':.0660,'wu':.0632,'jia':.0665,'thin':.0640}

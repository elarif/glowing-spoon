import type { Chapter } from './types';

export const chapter3: Chapter = {
  id: 'ch3',
  number: 3,
  title: 'Échec, défense et tactiques de base',
  subtitle: 'Donner échec, se défendre et repérer les premiers pièges tactiques.',
  lessons: [
    {
      id: '3-1',
      title: 'Donner échec et reconnaître un échec',
      summary: 'Repérer quand un roi est attaqué et trouver les coups qui donnent échec.',
      intro: [
        'Un roi est en échec quand une pièce adverse l’attaque.',
        'Quand ton roi est en échec, tu dois obligatoirement le sortir de l’échec au coup suivant : tu ne peux pas jouer autre chose.',
        'Pour donner échec à l’adversaire, attaque son roi avec une de tes pièces.',
      ],
      exercises: [
        {
          id: '3-1-e1',
          kind: 'qcm',
          prompt: 'Le roi blanc est-il en échec dans cette position ?',
          fen: '4k3/8/1b6/8/8/8/8/6K1 w - - 0 1',
          highlight: ['b6', 'g1'],
          options: ['Oui, le fou noir en b6 attaque le roi blanc', 'Non, le roi blanc n’est pas attaqué'],
          answer: 0,
          explanation:
            'Le fou noir en b6 attaque le roi blanc en g1 le long de la diagonale b6-c5-d4-e3-f2-g1. Un roi attaqué est en échec.',
        },
        {
          id: '3-1-e2',
          kind: 'move',
          prompt: 'Donne échec au roi noir avec la tour blanche.',
          fen: '4k3/8/8/8/8/8/8/4K2R w - - 0 1',
          from: 'h1',
          answers: ['h1h8'],
          hint: 'La tour doit arriver sur la rangée 8, là où se trouve le roi noir.',
          explanation:
            'La tour blanche monte en h8. Sur la rangée 8, elle attaque le roi noir en e8 : le roi noir est en échec.',
        },
        {
          id: '3-1-e3',
          kind: 'qcm',
          prompt: 'Le roi noir est-il en échec dans cette position ?',
          fen: '4k3/8/8/8/4N3/8/8/4R1K1 b - - 0 1',
          highlight: ['e1', 'e4', 'e8'],
          options: [
            'Oui, la tour blanche en e1 attaque le roi noir',
            'Non, le cavalier blanc en e4 bloque la tour blanche',
          ],
          answer: 1,
          explanation:
            'Non : la tour blanche en e1 est bloquée par son propre cavalier en e4. Une pièce de son camp arrête l’attaque : le roi noir n’est pas en échec.',
        },
        {
          id: '3-1-e4',
          kind: 'move',
          prompt: 'Déplace la dame blanche en h5 pour donner échec au roi noir.',
          fen: '4k3/8/8/8/8/8/8/3QK3 w - - 0 1',
          from: 'd1',
          answers: ['d1h5'],
          hint: 'La diagonale qui va de h5 vers e8 passe par g6 et f7.',
          explanation:
            'La dame blanche en h5 attaque le roi noir en e8 le long de la diagonale h5-g6-f7-e8 : le roi noir est en échec.',
        },
      ],
    },
    {
      id: '3-2',
      title: 'Les trois défenses : fuir, capturer, bloquer',
      summary: 'Fuir avec le roi, capturer la pièce qui donne échec ou bloquer l’attaque.',
      intro: [
        'Quand ton roi est en échec, tu as trois façons de te défendre.',
        'Fuir : déplacer le roi sur une case où il n’est plus attaqué.',
        'Capturer la pièce qui donne échec, ou bloquer l’attaque en mettant une pièce entre le roi et la pièce adverse (seulement contre une tour, un fou ou une dame).',
      ],
      exercises: [
        {
          id: '3-2-e1',
          kind: 'move',
          prompt: 'Le roi blanc est en échec. Fuir : déplace le roi sur une case où il n’est plus en échec.',
          fen: 'k3r3/8/8/8/8/8/8/4K3 w - - 0 1',
          from: 'e1',
          answers: ['e1d1', 'e1f1', 'e1d2', 'e1f2'],
          hint: 'Le roi doit quitter la colonne e, attaquée par la tour noire.',
          explanation:
            'Le roi blanc s’écarte de la colonne e : en d1, f1, d2 ou f2, la tour noire en e8 ne l’attaque plus. Fuir, c’est déplacer le roi sur une case sûre.',
        },
        {
          id: '3-2-e2',
          kind: 'move',
          prompt: 'Le roi blanc est en échec. Capture la pièce noire qui donne échec avec le roi.',
          fen: 'k7/8/8/8/8/8/4r3/4K3 w - - 0 1',
          from: 'e1',
          answers: ['e1e2'],
          hint: 'La tour noire en e2 est juste à côté du roi blanc, et elle n’est protégée par personne.',
          explanation:
            'Le roi blanc prend la tour noire en e2. Comme elle n’est pas protégée, le roi n’est plus en échec : capturer la pièce qui donne échec est une bonne défense.',
        },
        {
          id: '3-2-e3',
          kind: 'move',
          prompt: 'Le roi blanc est en échec. Bloquer : déplace le fou blanc en e2, entre le roi et la tour noire.',
          fen: 'k3r3/8/8/8/2B5/8/8/4K3 w - - 0 1',
          from: 'c4',
          answers: ['c4e2'],
          hint: 'Le fou blanc en c4 peut descendre en diagonale jusqu’à e2.',
          explanation:
            'Le fou blanc se place en e2, entre la tour noire en e8 et le roi blanc en e1. La tour n’atteint plus le roi : l’échec est bloqué. Le fou en e2 est même protégé par le roi.',
        },
        {
          id: '3-2-e4',
          kind: 'qcm',
          prompt: 'Ton roi est en échec. Quelles sont les trois façons de te défendre ?',
          fen: 'k3r3/8/8/8/8/8/8/4K3 w - - 0 1',
          highlight: ['e1', 'e8'],
          options: [
            'Fuir avec le roi, capturer la pièce qui donne échec, ou bloquer l’attaque',
            'Fuir avec le roi, roquer, ou abandonner',
            'Attendre, capturer le roi adverse, ou bloquer l’attaque',
          ],
          answer: 0,
          explanation:
            'Pour sortir d’un échec, il y a trois solutions : fuir avec le roi, capturer la pièce qui donne échec, ou bloquer l’attaque avec une pièce. On ne peut pas bloquer un cavalier ou un pion.',
        },
      ],
    },
    {
      id: '3-3',
      title: 'Le clouage et l’enfilade',
      summary: 'Bloquer une pièce malgré elle ou gagner la pièce cachée derrière.',
      intro: [
        'Un clouage est une attaque sur une pièce qui ne peut pas bouger, car derrière elle se trouve le roi (ou une pièce plus précieuse).',
        'Une enfilade est une attaque sur une pièce qui doit bouger : elle découvre alors une pièce plus précieuse placée derrière elle, que l’on capture.',
        'Clouage : la pièce attaquée reste clouée sur place. Enfilade : la pièce attaquée s’échappe et laisse prendre celle qui est derrière.',
      ],
      exercises: [
        {
          id: '3-3-e1',
          kind: 'qcm',
          prompt: 'Le cavalier noir en e5 est cloué à son roi. Que se passerait-il s’il bougeait ?',
          fen: '4k3/8/8/4n3/8/8/8/K3R3 b - - 0 1',
          highlight: ['e1', 'e5', 'e8'],
          options: [
            'Le roi noir serait en échec, c’est interdit',
            'Rien, le cavalier peut bouger librement',
            'Le cavalier serait capturé, mais le roi serait en sécurité',
          ],
          answer: 0,
          explanation:
            'La tour blanche en e1 attaque le cavalier noir en e5. Derrière le cavalier se trouve le roi noir en e8 : si le cavalier bougeait, la tour attaquerait directement le roi. C’est interdit, donc le cavalier est cloué.',
        },
        {
          id: '3-3-e2',
          kind: 'move',
          prompt: 'Le cavalier noir en e5 est cloué à son roi. Profite-en : capture-le avec la tour blanche.',
          fen: '4k3/8/8/4n3/8/8/8/K3R3 w - - 0 1',
          from: 'e1',
          answers: ['e1e5'],
          hint: 'La tour blanche peut monter sur la colonne e jusqu’au cavalier noir.',
          explanation:
            'La tour blanche prend le cavalier en e5. Le cavalier ne pouvait pas s’échapper : cloué au roi noir, il n’avait pas le droit de bouger. La tour donne même échec au roi en e8.',
        },
        {
          id: '3-3-e3',
          kind: 'qcm',
          prompt: 'Quelle est la différence entre un clouage et une enfilade ?',
          fen: '4q3/8/8/4k3/8/8/8/K3R3 b - - 0 1',
          highlight: ['e1', 'e5', 'e8'],
          options: [
            'Clouage : la pièce attaquée ne peut pas bouger. Enfilade : la pièce attaquée bouge et découvre une pièce plus précieuse derrière elle.',
            'Clouage : on attaque toujours le roi. Enfilade : on attaque toujours une dame.',
            'Il n’y a aucune différence : ce sont deux noms pour le même coup.',
          ],
          answer: 0,
          explanation:
            'Ici, la tour blanche en e1 donne échec au roi noir en e5. Le roi noir doit bouger, et la tour prendra ensuite la dame noire en e8, restée derrière lui : c’est une enfilade. Dans un clouage, la pièce attaquée ne peut pas bouger car elle cache le roi.',
        },
        {
          id: '3-3-e4',
          kind: 'move',
          prompt: 'Trouve le coup de tour qui crée une enfilade : attaque le roi noir, puis la dame noire placée derrière lui.',
          fen: '4q3/8/8/4k3/8/8/8/R6K w - - 0 1',
          from: 'a1',
          answers: ['a1e1'],
          hint: 'La tour doit arriver sur la colonne e pour attaquer le roi noir et la dame noire alignés dessus.',
          explanation:
            'La tour blanche va en e1 et donne échec au roi noir en e5. Le roi noir est obligé de bouger, puis la tour prend la dame noire en e8 restée sur la colonne e : c’est une enfilade.',
        },
      ],
    },
    {
      id: '3-4',
      title: 'La fourchette et l’attaque double',
      summary: 'Un seul coup pour attaquer deux pièces ennemies à la fois.',
      intro: [
        'Une attaque double est un coup qui menace deux pièces adverses en même temps.',
        'Quand une seule pièce attaque deux pièces à la fois, on parle aussi de fourchette. Le cavalier est le roi de la fourchette.',
        'Si l’une des deux pièces attaquées est le roi, l’adversaire doit d’abord sauver son roi : tu captures l’autre pièce au coup suivant.',
      ],
      exercises: [
        {
          id: '3-4-e1',
          kind: 'move',
          prompt: 'Trouve la fourchette du cavalier : un coup qui attaque en même temps le roi noir et la dame noire.',
          fen: '4k3/3q4/8/8/4N3/8/8/4K3 w - - 0 1',
          from: 'e4',
          answers: ['e4f6'],
          hint: 'Le cavalier doit sauter sur une case d’où il attaque à la fois e8 et d7.',
          explanation:
            'Le cavalier blanc saute en f6. Depuis f6, il attaque le roi noir en e8 et la dame noire en d7 : c’est une fourchette. Le roi noir est en échec et doit bouger, puis le cavalier prendra la dame.',
        },
        {
          id: '3-4-e2',
          kind: 'move',
          prompt: 'Trouve la fourchette de la dame : un coup qui attaque en même temps le roi noir et la tour noire.',
          fen: '2r3k1/8/8/8/8/8/8/3QK3 w - - 0 1',
          from: 'd1',
          answers: ['d1g4'],
          hint: 'La dame doit se placer sur la colonne g pour attaquer le roi, tout en visant la tour en c8 par la diagonale.',
          explanation:
            'La dame blanche va en g4. Elle donne échec au roi noir en g8 le long de la colonne g et attaque en même temps la tour noire en c8 sur la diagonale g4-f5-e6-d7-c8. Le roi doit bouger, puis la dame prend la tour.',
        },
        {
          id: '3-4-e3',
          kind: 'move',
          prompt: 'Trouve l’attaque double du fou blanc : un coup qui attaque en même temps la tour noire en c6 et le cavalier noir en e4.',
          fen: '4k3/8/2r5/8/2B1n3/8/8/4K3 w - - 0 1',
          from: 'c4',
          answers: ['c4d5'],
          hint: 'Le fou doit se placer en d5 : de là, il vise c6 sur une diagonale et e4 sur l’autre.',
          explanation:
            'Le fou blanc va en d5. Depuis d5, il attaque la tour noire en c6 sur une diagonale et le cavalier noir en e4 sur l’autre diagonale : c’est une attaque double. Les deux pièces sont sans défense, l’adversaire ne peut en sauver qu’une seule.',
        },
        {
          id: '3-4-e4',
          kind: 'qcm',
          prompt: 'Le cavalier blanc en f6 attaque le roi noir en e8 et la dame noire en d7. Comment appelle-t-on ce coup ?',
          fen: '4k3/3q4/5N2/8/8/8/8/4K3 b - - 0 1',
          highlight: ['f6', 'e8', 'd7'],
          options: ['Une fourchette', 'Un clouage', 'Un pat'],
          answer: 0,
          explanation:
            'Une fourchette est une attaque double : une seule pièce attaque deux pièces adverses en même temps. Ici, le cavalier blanc en f6 attaque le roi noir en e8 et la dame noire en d7.',
        },
      ],
    },
    {
      id: '3-5',
      title: 'Attaque à la découverte et échec double',
      summary: 'Déplacer une pièce pour en démasquer une autre, et attaquer avec deux pièces à la fois.',
      intro: [
        'Une attaque à la découverte se produit quand une pièce bouge et laisse apparaître l’attaque d’une autre pièce placée derrière elle.',
        'Si la pièce qui bouge donne aussi échec en même temps que celle qu’elle découvre, c’est un échec double : le roi est attaqué par deux pièces à la fois.',
        'Contre un échec double, impossible de bloquer ou de capturer les deux pièces : le roi doit obligatoirement fuir.',
      ],
      exercises: [
        {
          id: '3-5-e1',
          kind: 'qcm',
          prompt: 'Le cavalier blanc en e4 cache la tour blanche en e1. Si le cavalier bouge, que se passe-t-il ?',
          fen: '4k3/8/8/8/4N3/8/8/K3R3 w - - 0 1',
          highlight: ['e1', 'e4', 'e8'],
          options: [
            'La tour blanche donne échec au roi noir : c’est une attaque à la découverte',
            'Le cavalier donne échec tout seul',
            'Rien, la tour blanche reste bloquée',
          ],
          answer: 0,
          explanation:
            'La tour blanche en e1 est cachée par son propre cavalier en e4. Si le cavalier bouge, la tour attaque directement le roi noir en e8 : c’est une attaque à la découverte.',
        },
        {
          id: '3-5-e2',
          kind: 'move',
          prompt: 'Trouve le coup du cavalier qui capture la dame noire tout en découvrant un échec de la tour blanche.',
          fen: '4k3/8/3q4/8/4N3/8/8/K3R3 w - - 0 1',
          from: 'e4',
          answers: ['e4d6'],
          hint: 'Le cavalier blanc en e4 peut prendre la dame noire en d6. En partant, il libère la colonne e.',
          explanation:
            'Le cavalier blanc prend la dame noire en d6. En quittant la case e4, il découvre la tour blanche en e1, qui donne échec au roi noir en e8. C’est une attaque à la découverte.',
        },
        {
          id: '3-5-e3',
          kind: 'move',
          prompt: 'Trouve un échec double : déplace le cavalier blanc pour qu’il donne échec au roi noir tout en découvrant la tour blanche.',
          fen: '4k3/7p/8/8/4N3/8/8/4R2K w - - 0 1',
          from: 'e4',
          answers: ['e4d6', 'e4f6'],
          hint: 'Le cavalier doit quitter la colonne e et arriver sur une case d’où il attaque le roi noir en e8.',
          explanation:
            'Le cavalier va en d6 ou en f6. Dans les deux cas, il donne échec au roi noir en e8 et, en quittant la case e4, il découvre l’échec de la tour blanche en e1. Le roi noir est attaqué par deux pièces à la fois : c’est un échec double. Contre un échec double, seule la fuite du roi est possible.',
        },
      ],
    },
    {
      id: '3-6',
      title: 'Pièce en prise, pièce protégée, échange favorable',
      summary: 'Repérer les captures gratuites et compter les points avant d’échanger.',
      intro: [
        'Une pièce est en prise quand l’adversaire peut la capturer.',
        'Une pièce est protégée quand une autre pièce de son camp la défend : si l’adversaire la prend, on peut reprendre.',
        'Un échange est favorable quand on gagne plus de points qu’on n’en perd : par exemple, prendre une tour (5 points) avec un fou (3 points) qui sera repris fait gagner 5 − 3 = 2 points.',
      ],
      exercises: [
        {
          id: '3-6-e1',
          kind: 'qcm',
          prompt: 'Ton fou blanc en c3 peut prendre la tour noire en f6 (5 points), mais le pion noir en g7 protège la tour : ton fou serait repris. Est-ce un échange favorable ?',
          fen: '4k3/6p1/5r2/8/8/2B5/8/4K3 w - - 0 1',
          highlight: ['c3', 'f6', 'g7'],
          options: [
            'Oui, c’est favorable : je gagne 2 points (5 − 3)',
            'Non, c’est défavorable : je perds 2 points',
            'Non, c’est interdit de prendre une pièce protégée',
          ],
          answer: 0,
          explanation:
            'Prendre une tour (5 points) avec un fou (3 points) qui sera repris est un échange favorable : tu gagnes 5 − 3 = 2 points. C’est pour cela qu’il faut toujours regarder si la pièce est protégée.',
        },
        {
          id: '3-6-e2',
          kind: 'qcm',
          prompt: 'Le fou blanc en c4 attaque le cavalier noir en f7. Pourquoi le cavalier noir est-il protégé ?',
          fen: '4k3/5n2/8/8/2B5/8/8/4K3 w - - 0 1',
          highlight: ['c4', 'f7', 'e8'],
          options: [
            'Parce que le roi noir en e8 le défend : si le fou prend le cavalier, le roi reprend le fou',
            'Parce que le cavalier est plus fort que le fou',
            'Parce qu’un cavalier ne peut jamais être capturé',
          ],
          answer: 0,
          explanation:
            'Le cavalier noir en f7 est protégé par son roi en e8, juste à côté. Si le fou blanc le prend, le roi noir reprend le fou : le cavalier était protégé.',
        },
        {
          id: '3-6-e3',
          kind: 'move',
          prompt: 'Ton fou blanc en c3 attaque deux pièces noires : la tour en a5 et le cavalier en f6. Capture la pièce en prise qui n’est pas protégée.',
          fen: '4k3/6p1/5n2/r7/8/2B5/8/4K3 w - - 0 1',
          from: 'c3',
          answers: ['c3a5'],
          hint: 'Regarde ce qui protège chaque pièce : le pion noir en g7 s’occupe du cavalier en f6.',
          explanation:
            'Le fou blanc prend la tour noire en a5, qui n’est protégée par personne : c’est une capture gratuite. Le cavalier en f6, lui, est protégé par le pion noir en g7 : si le fou le prenait, le pion le reprendrait.',
        },
      ],
    },
  ],
};

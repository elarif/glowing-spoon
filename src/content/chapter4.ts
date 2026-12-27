import type { Chapter } from './types';

const OPTIONS = ['Échec et mat', 'Échec, mais pas mat', 'Pat'];

export const chapter4: Chapter = {
  id: 'ch4',
  number: 4,
  title: 'Reconnaître les mats',
  subtitle: 'Identifier les grands motifs de mat, et repérer les pièges où ce n’est pas mat.',
  lessons: [
    {
      id: '4-1',
      title: 'Les mats avec peu de pièces : dame et tour',
      summary: 'Reconnaître les mats de la dame seule et de la tour seule.',
      intro: [
        'Pour reconnaître un échec et mat, vérifie trois choses : le roi est-il en échec, peut-il fuir sur une case voisine, et peut-on prendre la pièce qui attaque ou bloquer l’échec ?',
        'Avec une dame seule, le roi attaquant protège souvent la dame et interdit les cases de fuite.',
        'Avec une tour seule, la tour contrôle une colonne ou une rangée pendant que le roi qui l’accompagne garde les cases de fuite.',
      ],
      exercises: [
        {
          id: '4-1-e1',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: 'k7/1QK5/8/8/8/8/8/8 b - - 0 1',
          highlight: ['a8', 'b7', 'c7'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat de la dame seule, dame protégée dans le coin. La dame blanche en b7 donne l’échec au roi noir en a8 et elle est protégée par le roi blanc en c7. Le roi noir ne peut pas prendre la dame : elle est défendue. Il n’a aucune case de fuite : a7 est contrôlée par la dame, b8 par la dame et le roi blanc, et b7 est occupée par la dame protégée. Aucune pièce ne peut s’interposer ni prendre la dame : c’est échec et mat.',
        },
        {
          id: '4-1-e2',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Blancs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '8/8/8/8/8/8/1qk5/K7 w - - 0 1',
          highlight: ['a1', 'b2', 'c2'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat de la dame seule, même motif avec les Noirs. La dame noire en b2 donne l’échec au roi blanc en a1 et elle est protégée par le roi noir en c2. Le roi blanc ne peut pas prendre la dame. Il n’a aucune case de fuite : a2 est contrôlée par la dame, b1 par la dame et le roi noir, et b2 est occupée par la dame protégée. Aucune pièce ne peut s’interposer ni prendre la dame : c’est échec et mat.',
        },
        {
          id: '4-1-e3',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: 'k6Q/8/1K6/8/8/8/8/8 b - - 0 1',
          highlight: ['a8', 'h8', 'b6'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat de la dame seule à distance. La dame blanche en h8 donne l’échec au roi noir en a8 en contrôlant toute la 8e rangée. Le roi blanc en b6 garde les cases de fuite a7 et b7, et b8 est contrôlée par la dame. Le roi noir ne peut pas prendre la dame, trop loin, et aucune pièce ne peut s’interposer ni la prendre : c’est échec et mat.',
        },
        {
          id: '4-1-e4',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '3k4/3Q4/3K4/8/8/8/8/8 b - - 0 1',
          highlight: ['d8', 'd7', 'd6'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat de la dame seule, dame collée au roi. La dame blanche en d7 donne l’échec au roi noir en d8 et elle est protégée par le roi blanc en d6. Le roi noir ne peut pas prendre la dame. Toutes ses cases voisines sont contrôlées : c7, d7 et e7 par le roi blanc et la dame, c8 et e8 par la dame. Aucune pièce ne peut s’interposer ni prendre la dame : c’est échec et mat.',
        },
        {
          id: '4-1-e5',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: 'k7/2K5/8/8/8/8/8/R7 b - - 0 1',
          highlight: ['a8', 'a1', 'c7'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat de la tour seule au coin. La tour blanche en a1 donne l’échec au roi noir en a8 sur la colonne a. Le roi blanc en c7 interdit les cases de fuite b7 et b8, et a7 est contrôlée par la tour. Le roi noir ne peut pas prendre la tour, trop loin, et aucune pièce ne peut s’interposer ni la prendre : c’est échec et mat.',
        },
        {
          id: '4-1-e6',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Blancs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: 'r7/8/8/8/8/8/2k5/K7 w - - 0 1',
          highlight: ['a1', 'a8', 'c2'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat de la tour seule, même motif avec les Noirs. La tour noire en a8 donne l’échec au roi blanc en a1 sur la colonne a. Le roi noir en c2 interdit les cases de fuite b1 et b2, et a2 est contrôlée par la tour. Le roi blanc ne peut pas prendre la tour, trop loin, et aucune pièce ne peut s’interposer ni la prendre : c’est échec et mat.',
        },
        {
          id: '4-1-e7',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '7k/5K2/8/8/8/8/8/7R b - - 0 1',
          highlight: ['h8', 'h1', 'f7'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat de la tour seule sur le bord. La tour blanche en h1 donne l’échec au roi noir en h8 sur la colonne h. Le roi blanc en f7 garde les cases g7 et g8, et h7 est contrôlée par la tour. Le roi noir ne peut pas prendre la tour, trop loin, et aucune pièce ne peut s’interposer ni la prendre : c’est échec et mat.',
        },
        {
          id: '4-1-e8',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '3k3R/8/3K4/8/8/8/8/8 b - - 0 1',
          highlight: ['d8', 'h8', 'd6'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat de la tour seule sur la dernière rangée. La tour blanche en h8 balaie la 8e rangée et donne l’échec au roi noir en d8. Le roi blanc en d6 contrôle les cases de fuite c7, d7 et e7 de la 7e rangée, et la tour contrôle c8 et e8. Le roi noir ne peut pas prendre la tour, trop loin, et aucune pièce ne peut s’interposer ni la prendre : c’est échec et mat.',
        },
      ],
    },
    {
      id: '4-2',
      title: 'Deux tours, deux fous, fou + cavalier',
      summary: 'Les mats à deux pièces : escalier, diagonales croisées et fou + cavalier.',
      intro: [
        'Deux tours se relaient pour fermer deux rangées ou deux colonnes : c’est le mat de l’escalier.',
        'Deux fous attaquent sur des diagonales croisées : l’un donne l’échec, l’autre contrôle une case de fuite.',
        'Avec un fou et un cavalier, le fou donne l’échec à distance, le cavalier garde une fuite et le roi protège le filet.',
      ],
      exercises: [
        {
          id: '4-2-e1',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: 'R6k/1R6/8/8/8/8/8/6K1 b - - 0 1',
          highlight: ['h8', 'a8', 'b7'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat de l’escalier avec deux tours. La tour blanche en a8 donne l’échec au roi noir en h8 en contrôlant la 8e rangée, et la tour en b7 contrôle la 7e rangée. Le roi noir n’a plus aucune case : g8 est contrôlée par la tour de a8, g7 et h7 par la tour de b7. Il ne peut pas prendre la tour, trop loin, et aucune pièce ne peut s’interposer ni la prendre : c’est échec et mat.',
        },
        {
          id: '4-2-e2',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Blancs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '6k1/8/8/8/8/8/1r6/r6K w - - 0 1',
          highlight: ['h1', 'a1', 'b2'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat de l’escalier avec deux tours, même motif avec les Noirs. La tour noire en a1 donne l’échec au roi blanc en h1 en contrôlant la 1re rangée, et la tour en b2 contrôle la 2e rangée. Le roi blanc n’a plus aucune case : g1 est contrôlée par la tour de a1, g2 et h2 par la tour de b2. Il ne peut pas prendre la tour, trop loin, et aucune pièce ne peut s’interposer ni la prendre : c’est échec et mat.',
        },
        {
          id: '4-2-e3',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '7k/8/6K1/3B4/8/8/8/B7 b - - 0 1',
          highlight: ['h8', 'a1', 'd5'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat des deux fous sur des diagonales croisées. Le fou blanc en a1 donne l’échec au roi noir en h8 sur la grande diagonale. L’autre fou, en d5, contrôle g8, et le roi blanc en g6 garde g7 et h7 (g7 est aussi contrôlée par le fou de a1). Le roi noir ne peut pas prendre le fou, trop loin, et aucune pièce ne peut s’interposer ni le prendre : c’est échec et mat.',
        },
        {
          id: '4-2-e4',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Blancs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: 'b7/8/8/8/3b4/6k1/8/7K w - - 0 1',
          highlight: ['h1', 'a8', 'd4'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat des deux fous sur des diagonales croisées, même motif avec les Noirs. Le fou noir en a8 donne l’échec au roi blanc en h1 sur la grande diagonale. L’autre fou, en d4, contrôle g1, et le roi noir en g3 garde g2 et h2 (g2 est aussi contrôlée par le fou de a8). Le roi blanc ne peut pas prendre le fou, trop loin, et aucune pièce ne peut s’interposer ni le prendre : c’est échec et mat.',
        },
        {
          id: '4-2-e5',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '7k/5K2/8/6N1/8/8/8/B7 b - - 0 1',
          highlight: ['h8', 'a1', 'g5'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat du fou et du cavalier dans le coin sombre. Le fou blanc en a1 donne l’échec au roi noir en h8 sur la diagonale. Le cavalier blanc en g5 garde h7, et le roi blanc en f7 garde g8 et g7 (g7 est aussi contrôlée par le fou de a1). Le roi noir ne peut pas prendre le fou, trop loin, et aucune pièce ne peut s’interposer ni le prendre : c’est échec et mat.',
        },
        {
          id: '4-2-e6',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Blancs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: 'b7/8/8/8/6n1/8/5k2/7K w - - 0 1',
          highlight: ['h1', 'a8', 'g4'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat du fou et du cavalier, même motif avec les Noirs. Le fou noir en a8 donne l’échec au roi blanc en h1 sur la diagonale. Le cavalier noir en g4 garde h2, et le roi noir en f2 garde g1 et g2 (g2 est aussi contrôlée par le fou de a8). Le roi blanc ne peut pas prendre le fou, trop loin, et aucune pièce ne peut s’interposer ni le prendre : c’est échec et mat.',
        },
        {
          id: '4-2-e7',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: 'k7/2K5/8/1N6/8/8/8/7B b - - 0 1',
          highlight: ['a8', 'h1', 'b5'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat du fou et du cavalier dans un autre coin. Le fou blanc en h1 donne l’échec au roi noir en a8 sur la diagonale. Le cavalier blanc en b5 couvre a7, et le roi blanc en c7 couvre b8 et b7 (b7 est aussi contrôlée par le fou de h1). Le roi noir ne peut pas prendre le fou, trop loin, et aucune pièce ne peut s’interposer ni le prendre : c’est échec et mat.',
        },
      ],
    },
    {
      id: '4-3',
      title: 'Mat du couloir et mat étouffé',
      summary: 'Quand les propres pièces du roi l’empêchent de fuir.',
      intro: [
        'Mat du couloir : le roi est enfermé derrière ses propres pions, et une tour ou une dame balaie la dernière rangée.',
        'Mat étouffé : le roi est bloqué par ses propres pièces ; un cavalier donne l’échec, et cet échec ne peut pas être bloqué.',
        'Dans les deux cas, vérifie que le roi ne peut pas prendre la pièce qui attaque et qu’aucune pièce ne peut s’interposer.',
      ],
      exercises: [
        {
          id: '4-3-e1',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '4R1k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1',
          highlight: ['g8', 'e8'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat du couloir avec la tour. Le roi noir en g8 est enfermé derrière ses propres pions f7, g7 et h7. La tour blanche en e8 donne l’échec sur la 8e rangée et contrôle aussi f8 et h8, les seules cases de fuite. Le roi noir ne peut pas prendre la tour, trop loin, et aucune pièce ne peut s’interposer ni la prendre : c’est échec et mat.',
        },
        {
          id: '4-3-e2',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '3Q2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1',
          highlight: ['g8', 'd8'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat du couloir avec la dame. Le roi noir en g8 est enfermé derrière ses propres pions f7, g7 et h7. La dame blanche en d8 donne l’échec en balayant la 8e rangée et contrôle aussi f8 et h8. Le roi noir ne peut pas prendre la dame, trop loin, et aucune pièce ne peut s’interposer ni la prendre : c’est échec et mat.',
        },
        {
          id: '4-3-e3',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Blancs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '6k1/5ppp/8/8/8/8/5PPP/4r1K1 w - - 0 1',
          highlight: ['g1', 'e1'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat du couloir, même motif avec les Noirs. Le roi blanc en g1 est enfermé derrière ses propres pions f2, g2 et h2. La tour noire en e1 donne l’échec en balayant la 1re rangée et contrôle aussi f1 et h1. Le roi blanc ne peut pas prendre la tour, trop loin, et aucune pièce ne peut s’interposer ni la prendre : c’est échec et mat.',
        },
        {
          id: '4-3-e4',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '6rk/5Npp/8/8/8/8/8/6K1 b - - 0 1',
          highlight: ['h8', 'f7'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat étouffé avec le cavalier. C’est la position finale typique après un sacrifice de dame : le cavalier blanc en f7 donne l’échec au roi noir en h8. Le roi noir est étouffé par ses propres pièces : le pion g7, la tour g8 et le pion h7 bloquent toutes les cases voisines. Le roi ne peut pas prendre le cavalier, trop loin, et aucune pièce ne peut le prendre ; un échec de cavalier ne se bloque pas : c’est échec et mat.',
        },
        {
          id: '4-3-e5',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Blancs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '6k1/8/8/8/8/8/5nPP/6RK w - - 0 1',
          highlight: ['h1', 'f2'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat étouffé avec le cavalier, même motif avec les Noirs. Le cavalier noir en f2 donne l’échec au roi blanc en h1. Le roi blanc est étouffé par ses propres pièces : la tour g1, le pion g2 et le pion h2 bloquent toutes les cases voisines. Le roi ne peut pas prendre le cavalier, trop loin, et aucune pièce ne peut le prendre ; un échec de cavalier ne se bloque pas : c’est échec et mat.',
        },
      ],
    },
    {
      id: '4-4',
      title: 'Les mats classiques',
      summary: 'Berger, imbécile, Boden, Anastasie, arabe, épaulette et échec double.',
      intro: [
        'Certains mats portent un nom : les reconnaître aide à voir plus vite le motif sur l’échiquier.',
        'Le mat du berger et le mat de l’imbécile arrivent très vite en début de partie, souvent par une erreur.',
        'Les autres ont chacun leur signature : deux fous croisés (Boden), tour et cavalier (Anastasie, arabe), dame protégée (épaulette) ou échec double.',
      ],
      exercises: [
        {
          id: '4-4-e1',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: 'r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 4',
          highlight: ['e8', 'f7', 'c4'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat du berger. La dame blanche en f7 donne l’échec au roi noir en e8 et attaque le point faible f7 ; le fou blanc en c4 protège la dame. Le roi noir n’a aucune défense : d7, d8 et f8 sont occupées par ses propres pièces, e7 est contrôlée par la dame, et le roi ne peut pas prendre la dame en f7 car le fou en c4 la défend. Aucune pièce ne peut s’interposer ni prendre la dame : c’est échec et mat. Partie : 1.e4 e5 2.Fc4 Cc6 3.Dh5 Cf6 4.Dxf7#.',
        },
        {
          id: '4-4-e2',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Blancs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: 'rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3',
          highlight: ['e1', 'h4'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat de l’imbécile. Les pions blancs f3 et g4 ont ouvert la diagonale jusqu’au roi blanc en e1, et la dame noire en h4 donne l’échec. Le roi blanc ne peut pas sortir : d1, d2, e2 et f1 sont occupées par ses propres pièces, et f2 est contrôlée par la dame noire. La dame est trop loin pour être prise, et aucune pièce ne peut s’interposer ni la prendre : c’est échec et mat. Partie : 1.f3 e5 2.g4 Dh4#.',
        },
        {
          id: '4-4-e3',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '2kr4/3n4/B7/8/5B2/8/8/6K1 b - - 0 1',
          highlight: ['c8', 'a6', 'f4'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat de Boden, avec deux fous croisés. Le fou blanc en a6 donne l’échec au roi noir en c8. L’autre fou, en f4, croise ses diagonales et contrôle b8 et c7, tandis que b7 est contrôlée par le fou en a6 ; d7 et d8 sont occupées par les pièces noires (le cavalier et la tour). Le roi noir ne peut pas prendre le fou, trop loin, et aucune pièce ne peut s’interposer ni le prendre : c’est échec et mat.',
        },
        {
          id: '4-4-e4',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '8/4N1pk/8/8/8/8/8/6KR b - - 0 1',
          highlight: ['h7', 'h1', 'e7'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat d’Anastasie, avec la tour et le cavalier. La tour blanche en h1 donne l’échec au roi noir en h7 sur la colonne h, et contrôle aussi h6 et h8. Le cavalier blanc en e7 couvre g6 et g8, et le pion noir en g7 bouche la dernière fuite. Le roi noir ne peut pas prendre la tour, trop loin, et aucune pièce ne peut s’interposer ni la prendre : c’est échec et mat.',
        },
        {
          id: '4-4-e5',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '7k/7R/5N2/8/8/8/8/6K1 b - - 0 1',
          highlight: ['h8', 'h7', 'f6'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat arabe, avec la tour et le cavalier. La tour blanche en h7 donne l’échec au roi noir en h8. La tour est protégée par le cavalier blanc en f6, qui contrôle aussi g8 ; g7 est contrôlée par la tour. Le roi noir ne peut pas prendre la tour car le cavalier la défend, et aucune pièce ne peut s’interposer ni la prendre : c’est échec et mat.',
        },
        {
          id: '4-4-e6',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '6rk/6pQ/8/8/8/8/8/6KR b - - 0 1',
          highlight: ['h8', 'h7', 'h1'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat en épaulette. La dame blanche en h7 donne l’échec au roi noir en h8 et elle est protégée par la tour blanche en h1. La tour noire en g8 et le pion noir en g7 font office d’épaulettes : ils bloquent les cases de fuite de leur propre roi. Le roi noir ne peut pas prendre la dame, défendue par la tour, et aucune pièce ne peut s’interposer ni la prendre : c’est échec et mat.',
        },
        {
          id: '4-4-e7',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '7k/5N2/7K/8/8/8/1B6/6R1 b - - 0 1',
          highlight: ['h8', 'b2', 'f7'],
          options: OPTIONS,
          answer: 0,
          explanation:
            'Mat par échec double. Le fou blanc en b2 et le cavalier blanc en f7 attaquent en même temps le roi noir en h8 : c’est un échec double. Impossible de bloquer ou de prendre les deux pièces à la fois ; seul un déplacement du roi pourrait sauver, mais aucune case n’est libre : g8 est contrôlée par la tour blanche en g1, h7 par le roi blanc en h6, et g7 par la tour en g1 et le fou en b2. C’est échec et mat.',
        },
      ],
    },
    {
      id: '4-5',
      title: 'Pièges : ce n’est pas mat',
      summary: 'Échec sans mat ou pat : apprendre à ne pas crier « mat » trop vite.',
      intro: [
        'Avant de dire « échec et mat », vérifie toujours si le roi peut fuir, si on peut prendre la pièce qui attaque ou si on peut bloquer l’échec.',
        'Un échec n’est pas forcément un mat : il peut rester une case de fuite, une capture possible ou un blocage.',
        'Attention au pat : le roi n’est pas en échec et n’a aucun coup légal ; la partie est nulle, ce n’est pas un mat.',
      ],
      exercises: [
        {
          id: '4-5-e1',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '3Qk3/2K5/8/8/8/8/8/8 b - - 0 1',
          highlight: ['e8', 'd8', 'f7'],
          options: OPTIONS,
          answer: 1,
          explanation:
            'Piège : le roi peut fuir, ce n’est pas un mat. Le roi noir en e8 est bien en échec sur la 8e rangée (dame blanche en d8), mais il reste une case de fuite : il peut aller en f7, qu’aucune pièce blanche ne contrôle. Il manque le contrôle d’une case de fuite : c’est un échec, mais pas un mat.',
        },
        {
          id: '4-5-e2',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '4k3/4Q3/8/8/8/8/8/K7 b - - 0 1',
          highlight: ['e8', 'e7'],
          options: OPTIONS,
          answer: 1,
          explanation:
            'Piège : le roi peut prendre la dame, ce n’est pas un mat. La dame blanche en e7 donne l’échec au roi noir en e8, mais elle n’est protégée par aucune pièce. Le roi noir peut la capturer en e7 : c’est un échec, mais pas un mat.',
        },
        {
          id: '4-5-e3',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '7k/6b1/8/7Q/8/8/8/6K1 b - - 0 1',
          highlight: ['h8', 'h5', 'h6'],
          options: OPTIONS,
          answer: 1,
          explanation:
            'Piège : on peut bloquer l’échec, ce n’est pas un mat. La dame blanche en h5 donne l’échec au roi noir en h8 sur la colonne h. Le fou noir en g7 peut s’interposer en h6 pour bloquer l’échec, et le roi noir peut aussi fuir en g8 : c’est un échec, mais pas un mat.',
        },
        {
          id: '4-5-e4',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '7k/5K2/6Q1/8/8/8/8/8 b - - 0 1',
          highlight: ['h8', 'f7', 'g6'],
          options: OPTIONS,
          answer: 2,
          explanation:
            'Attention, c’est un pat, pas un mat. Le roi noir en h8 n’est pas attaqué : il n’est pas en échec. Mais il n’a aucun coup légal : toutes ses cases sont contrôlées. Quand le roi n’est pas en échec et n’a aucun coup, c’est un pat : la partie est nulle.',
        },
        {
          id: '4-5-e5',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: '7k/6Q1/8/8/8/8/8/K7 b - - 0 1',
          highlight: ['h8', 'g7'],
          options: OPTIONS,
          answer: 1,
          explanation:
            'Piège : la dame n’est pas défendue, ce n’est pas un mat. La dame blanche en g7 donne l’échec au roi noir en h8, mais aucune pièce blanche ne la défend. Le roi noir peut prendre la dame en g7 : c’est un échec, mais pas un mat.',
        },
        {
          id: '4-5-e6',
          kind: 'qcm',
          prompt: 'Observe cette position. Les Noirs sont au trait : est-ce un échec et mat, un échec sans mat, ou un pat ?',
          fen: 'k7/2K5/1Q6/8/8/8/8/8 b - - 0 1',
          highlight: ['a8', 'c7', 'b6'],
          options: OPTIONS,
          answer: 2,
          explanation:
            'Encore un pat, pas un mat. Le roi noir en a8 n’est pas attaqué : il n’est pas en échec. Ses cases a7, b7 et b8 sont toutes contrôlées, mais comme le roi n’est pas en échec et n’a aucun coup légal, c’est un pat : une partie nulle, pas un mat.',
        },
      ],
    },
  ],
};

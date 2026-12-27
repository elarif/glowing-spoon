export interface MateTemplate {
  id: string;
  nom: string;
  type: 'mat' | 'piege';
  fen: string;
  idee: string;
}

export const MATE_TEMPLATES: MateTemplate[] = [
  { id: 'dame-coin', nom: 'Dame seule — dame protégée dans le coin', type: 'mat', fen: 'k7/1QK5/8/8/8/8/8/8 b - - 0 1', idee: 'La dame est protégée par le roi : le roi adverse ne peut pas la prendre et n\'a aucune case de fuite.' },
  { id: 'dame-noirs', nom: 'Dame seule — même motif avec les Noirs', type: 'mat', fen: '8/8/8/8/8/8/1qk5/K7 w - - 0 1', idee: 'Même motif avec les Noirs : la dame noire est protégée par le roi noir.' },
  { id: 'dame-distance', nom: 'Dame seule — dame à distance', type: 'mat', fen: 'k6Q/8/1K6/8/8/8/8/8 b - - 0 1', idee: 'La dame contrôle toute la 8e rangée ; le roi blanc en b6 garde les cases de fuite a7 et b7.' },
  { id: 'dame-bord', nom: 'Dame seule — dame collée au roi', type: 'mat', fen: '3k4/3Q4/3K4/8/8/8/8/8 b - - 0 1', idee: 'La dame est juste devant le roi noir, mais le roi blanc la protège : le roi noir ne peut ni la prendre ni fuir.' },
  { id: 'tour-coin', nom: 'Tour seule — mat au coin', type: 'mat', fen: 'k7/2K5/8/8/8/8/8/R7 b - - 0 1', idee: 'La tour donne l\'échec sur la colonne a ; le roi blanc en c7 interdit les cases b8 et b7.' },
  { id: 'tour-noirs', nom: 'Tour seule — même motif avec les Noirs', type: 'mat', fen: 'r7/8/8/8/8/8/2k5/K7 w - - 0 1', idee: 'Même motif avec les Noirs : la tour noire donne l\'échec et le roi noir garde les fuites.' },
  { id: 'tour-bord', nom: 'Tour seule — mat sur le bord', type: 'mat', fen: '7k/5K2/8/8/8/8/8/7R b - - 0 1', idee: 'La tour contrôle la colonne h ; le roi blanc en f7 garde g8 et g7.' },
  { id: 'tour-rangee', nom: 'Tour seule — mat sur la dernière rangée', type: 'mat', fen: '3k3R/8/3K4/8/8/8/8/8 b - - 0 1', idee: 'La tour balaie la 8e rangée ; le roi blanc en d6 contrôle les cases de fuite de la 7e rangée.' },
  { id: 'deux-tours-escalier', nom: 'Deux tours — mat de l\'escalier', type: 'mat', fen: 'R6k/1R6/8/8/8/8/8/6K1 b - - 0 1', idee: 'Les deux tours se relaient : l\'une contrôle la 8e rangée, l\'autre la 7e. Le roi n\'a plus aucune case.' },
  { id: 'deux-tours-noirs', nom: 'Deux tours — même motif avec les Noirs', type: 'mat', fen: '6k1/8/8/8/8/8/1r6/r6K w - - 0 1', idee: 'Même motif avec les Noirs : les deux tours noires ferment l\'escalier autour du roi blanc.' },
  { id: 'deux-fous', nom: 'Deux fous — diagonales croisées', type: 'mat', fen: '7k/8/6K1/3B4/8/8/8/B7 b - - 0 1', idee: 'Un fou donne l\'échec sur la grande diagonale, l\'autre contrôle g8 ; le roi blanc garde g7 et h7.' },
  { id: 'deux-fous-noirs', nom: 'Deux fous — même motif avec les Noirs', type: 'mat', fen: 'b7/8/8/8/3b4/6k1/8/7K w - - 0 1', idee: 'Même motif avec les Noirs : les deux fous noirs attaquent sur deux diagonales croisées.' },
  { id: 'fou-cavalier-1', nom: 'Fou + cavalier — coin sombre', type: 'mat', fen: '7k/5K2/8/6N1/8/8/8/B7 b - - 0 1', idee: 'Le fou donne l\'échec sur la diagonale, le cavalier en g5 garde h7, et le roi blanc garde g8 et g7.' },
  { id: 'fou-cavalier-noirs', nom: 'Fou + cavalier — même motif avec les Noirs', type: 'mat', fen: 'b7/8/8/8/6n1/8/5k2/7K w - - 0 1', idee: 'Même motif avec les Noirs : le fou noir donne l\'échec, le cavalier noir garde la fuite et le roi noir protège le filet.' },
  { id: 'fou-cavalier-2', nom: 'Fou + cavalier — autre coin', type: 'mat', fen: 'k7/2K5/8/1N6/8/8/8/7B b - - 0 1', idee: 'Même principe dans un autre coin : le cavalier en b5 couvre a7, et le roi blanc couvre b8 et b7.' },
  { id: 'couloir-tour', nom: 'Mat du couloir — tour', type: 'mat', fen: '4R1k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1', idee: 'Le roi noir est enfermé derrière ses propres pions ; la tour sur la 8e rangée donne l\'échec et interdit toute fuite.' },
  { id: 'couloir-dame', nom: 'Mat du couloir — dame', type: 'mat', fen: '3Q2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1', idee: 'Même idée avec la dame : elle balaie la 8e rangée pendant que les pions noirs bloquent le roi.' },
  { id: 'couloir-noirs', nom: 'Mat du couloir — les Noirs matent', type: 'mat', fen: '6k1/5ppp/8/8/8/8/5PPP/4r1K1 w - - 0 1', idee: 'Même motif avec les Noirs : les pions blancs bouchent la sortie et la tour noire balaie la 1re rangée.' },
  { id: 'etouffe', nom: 'Mat étouffé — cavalier', type: 'mat', fen: '6rk/5Npp/8/8/8/8/8/6K1 b - - 0 1', idee: 'Position finale typique après un sacrifice de dame : le cavalier en f7 donne l\'échec et le roi noir est étouffé par ses propres pièces.' },
  { id: 'etouffe-noirs', nom: 'Mat étouffé — même motif avec les Noirs', type: 'mat', fen: '6k1/8/8/8/8/8/5nPP/6RK w - - 0 1', idee: 'Même motif avec les Noirs : le cavalier noir donne l\'échec, le roi blanc est étouffé par ses propres pièces.' },
  { id: 'berger', nom: 'Mat du berger', type: 'mat', fen: 'r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 4', idee: 'La dame et le fou blancs attaquent f7, le point faible du roi noir ; le roi noir n\'a aucune défense.' },
  { id: 'imbecile', nom: 'Mat de l\'imbécile', type: 'mat', fen: 'rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3', idee: 'Les pions f3 et g4 ont ouvert la diagonale jusqu\'au roi blanc ; la dame noire en h4 donne un échec dont le roi ne peut pas sortir.' },
  { id: 'boden', nom: 'Mat de Boden — deux fous croisés', type: 'mat', fen: '2kr4/3n4/B7/8/5B2/8/8/6K1 b - - 0 1', idee: 'Les deux fous blancs attaquent sur des diagonales qui se croisent ; le roi noir en c8 est pris entre les deux.' },
  { id: 'anastasie', nom: 'Mat d\'Anastasie — tour et cavalier', type: 'mat', fen: '8/4N1pk/8/8/8/8/8/6KR b - - 0 1', idee: 'Le cavalier blanc en e7 couvre g8 et g6 ; la tour sur la colonne h donne l\'échec et le pion noir g7 bouche la fuite.' },
  { id: 'arabe', nom: 'Mat arabe — tour et cavalier', type: 'mat', fen: '7k/7R/5N2/8/8/8/8/6K1 b - - 0 1', idee: 'La tour en h7 donne l\'échec et est protégée par le cavalier en f6 ; le cavalier contrôle aussi g8.' },
  { id: 'epaulette', nom: 'Mat en épaulette — dame protégée', type: 'mat', fen: '6rk/6pQ/8/8/8/8/8/6KR b - - 0 1', idee: 'La dame en h7 donne l\'échec et est protégée par la tour h1 ; la tour noire g8 et le pion g7 font office d\'épaulettes et bouchent la fuite.' },
  { id: 'double-echec', nom: 'Mat par échec double', type: 'mat', fen: '7k/5N2/7K/8/8/8/1B6/6R1 b - - 0 1', idee: 'Le cavalier et le fou donnent l\'échec en même temps : impossible de bloquer ou de prendre les deux pièces à la fois.' },
  { id: 'piege-fuite', nom: 'Piège — le roi peut fuir', type: 'piege', fen: '3Qk3/2K5/8/8/8/8/8/8 b - - 0 1', idee: 'Le roi est en échec, mais il reste une case de fuite : ce n\'est pas un mat.' },
  { id: 'piege-dame-non-protegee', nom: 'Piège — le roi peut prendre la dame', type: 'piege', fen: '4k3/4Q3/8/8/8/8/8/K7 b - - 0 1', idee: 'La dame donne l\'échec mais n\'est pas défendue : le roi peut la prendre.' },
  { id: 'piege-blocage', nom: 'Piège — on peut bloquer l\'échec', type: 'piege', fen: '7k/6b1/8/7Q/8/8/8/6K1 b - - 0 1', idee: 'L\'échec peut être bloqué ou le roi peut fuir : ce n\'est pas un mat.' },
  { id: 'piege-pat', nom: 'Piège — c\'est un pat, pas un mat', type: 'piege', fen: '7k/5K2/6Q1/8/8/8/8/8 b - - 0 1', idee: 'Le roi n\'est pas en échec : ce n\'est pas un mat, c\'est un pat.' },
  { id: 'piege-dame-non-defendue', nom: 'Piège — dame non défendue dans le coin', type: 'piege', fen: '7k/6Q1/8/8/8/8/8/K7 b - - 0 1', idee: 'La dame donne l\'échec mais le roi peut la prendre : ce n\'est pas un mat.' },
  { id: 'piege-pat-2', nom: 'Piège — encore un pat', type: 'piege', fen: 'k7/2K5/1Q6/8/8/8/8/8 b - - 0 1', idee: 'Le roi n\'est pas en échec et n\'a aucun coup : c\'est un pat.' },
];

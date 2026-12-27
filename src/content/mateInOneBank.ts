export interface MateInOneSeed {
  fen: string;
  from: string;
  to: string;
  promotion: string;
  san: string;
  label: string;
}

export const MATE_IN_ONE_BANK: MateInOneSeed[] = [
  { fen: 'k7/8/1K6/8/8/8/1Q6/8 w - - 0 1', from: 'b2', to: 'h8', promotion: '', san: 'Qh8#', label: 'Dame seule — dame à distance' },
  { fen: 'k7/8/1K6/8/8/8/7Q/8 w - - 0 1', from: 'h2', to: 'h8', promotion: '', san: 'Qh8#', label: 'Dame seule — dame à distance' },
  { fen: 'k7/2K5/8/8/8/8/8/1R6 w - - 0 1', from: 'b1', to: 'a1', promotion: '', san: 'Ra1#', label: 'Tour seule — mat au coin' },
  { fen: 'k7/2K5/8/8/8/8/8/2R5 w - - 0 1', from: 'c1', to: 'a1', promotion: '', san: 'Ra1#', label: 'Tour seule — mat au coin' },
  { fen: 'k7/2K5/8/8/8/8/8/3R4 w - - 0 1', from: 'd1', to: 'a1', promotion: '', san: 'Ra1#', label: 'Tour seule — mat au coin' },
  { fen: '1r6/8/8/8/8/8/2k5/K7 b - - 0 1', from: 'b8', to: 'a8', promotion: '', san: 'Ra8#', label: 'Tour seule — même motif avec les Noirs' },
  { fen: '2r5/8/8/8/8/8/2k5/K7 b - - 0 1', from: 'c8', to: 'a8', promotion: '', san: 'Ra8#', label: 'Tour seule — même motif avec les Noirs' },
  { fen: '3r4/8/8/8/8/8/2k5/K7 b - - 0 1', from: 'd8', to: 'a8', promotion: '', san: 'Ra8#', label: 'Tour seule — même motif avec les Noirs' },
  { fen: '7k/5K2/8/8/8/8/8/R7 w - - 0 1', from: 'a1', to: 'h1', promotion: '', san: 'Rh1#', label: 'Tour seule — mat sur le bord' },
  { fen: '7k/5K2/8/8/8/8/8/1R6 w - - 0 1', from: 'b1', to: 'h1', promotion: '', san: 'Rh1#', label: 'Tour seule — mat sur le bord' },
  { fen: '7k/5K2/8/8/8/8/8/2R5 w - - 0 1', from: 'c1', to: 'h1', promotion: '', san: 'Rh1#', label: 'Tour seule — mat sur le bord' },
  { fen: '3k4/8/3K4/8/8/8/8/7R w - - 0 1', from: 'h1', to: 'h8', promotion: '', san: 'Rh8#', label: 'Tour seule — mat sur la dernière rangée' },
  { fen: '3k4/8/3K4/8/8/8/7R/8 w - - 0 1', from: 'h2', to: 'h8', promotion: '', san: 'Rh8#', label: 'Tour seule — mat sur la dernière rangée' },
  { fen: '3k4/8/3K4/8/8/7R/8/8 w - - 0 1', from: 'h3', to: 'h8', promotion: '', san: 'Rh8#', label: 'Tour seule — mat sur la dernière rangée' },
  { fen: '7k/1R6/8/8/8/8/8/R5K1 w - - 0 1', from: 'a1', to: 'a8', promotion: '', san: 'Ra8#', label: 'Deux tours — mat de l\'escalier' },
  { fen: '7k/1R6/8/8/8/8/R7/6K1 w - - 0 1', from: 'a2', to: 'a8', promotion: '', san: 'Ra8#', label: 'Deux tours — mat de l\'escalier' },
  { fen: '7k/1R6/8/8/8/R7/8/6K1 w - - 0 1', from: 'a3', to: 'a8', promotion: '', san: 'Ra8#', label: 'Deux tours — mat de l\'escalier' },
  { fen: '6k1/8/8/8/8/r7/1r6/7K b - - 0 1', from: 'a3', to: 'a1', promotion: '', san: 'Ra1#', label: 'Deux tours — même motif avec les Noirs' },
  { fen: '6k1/8/8/8/r7/8/1r6/7K b - - 0 1', from: 'a4', to: 'a1', promotion: '', san: 'Ra1#', label: 'Deux tours — même motif avec les Noirs' },
  { fen: '6k1/8/8/r7/8/8/1r6/7K b - - 0 1', from: 'a5', to: 'a1', promotion: '', san: 'Ra1#', label: 'Deux tours — même motif avec les Noirs' },
  { fen: '6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1', from: 'e1', to: 'e8', promotion: '', san: 'Re8#', label: 'Mat du couloir — tour' },
  { fen: '6k1/5ppp/8/8/8/8/4RPPP/6K1 w - - 0 1', from: 'e2', to: 'e8', promotion: '', san: 'Re8#', label: 'Mat du couloir — tour' },
  { fen: '6k1/5ppp/8/8/8/4R3/5PPP/6K1 w - - 0 1', from: 'e3', to: 'e8', promotion: '', san: 'Re8#', label: 'Mat du couloir — tour' },
  { fen: '6k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - - 0 1', from: 'd1', to: 'd8', promotion: '', san: 'Qd8#', label: 'Mat du couloir — dame' },
  { fen: '6k1/5ppp/8/8/8/8/3Q1PPP/6K1 w - - 0 1', from: 'd2', to: 'd8', promotion: '', san: 'Qd8#', label: 'Mat du couloir — dame' },
  { fen: '6k1/5ppp/8/8/8/3Q4/5PPP/6K1 w - - 0 1', from: 'd3', to: 'd8', promotion: '', san: 'Qd8#', label: 'Mat du couloir — dame' },
  { fen: '6k1/5ppp/8/8/8/8/4rPPP/6K1 b - - 0 1', from: 'e2', to: 'e1', promotion: '', san: 'Re1#', label: 'Mat du couloir — les Noirs matent' },
  { fen: '6k1/5ppp/8/8/8/4r3/5PPP/6K1 b - - 0 1', from: 'e3', to: 'e1', promotion: '', san: 'Re1#', label: 'Mat du couloir — les Noirs matent' },
  { fen: '6k1/5ppp/8/8/4r3/8/5PPP/6K1 b - - 0 1', from: 'e4', to: 'e1', promotion: '', san: 'Re1#', label: 'Mat du couloir — les Noirs matent' },
  { fen: '6rk/6pp/3N4/8/8/8/8/6K1 w - - 0 1', from: 'd6', to: 'f7', promotion: '', san: 'Nf7#', label: 'Mat étouffé — cavalier' },
  { fen: '3N2rk/6pp/8/8/8/8/8/6K1 w - - 0 1', from: 'd8', to: 'f7', promotion: '', san: 'Nf7#', label: 'Mat étouffé — cavalier' },
  { fen: '6rk/6pp/8/4N3/8/8/8/6K1 w - - 0 1', from: 'e5', to: 'f7', promotion: '', san: 'Nf7#', label: 'Mat étouffé — cavalier' },
  { fen: '6k1/8/8/8/8/8/6PP/3n2RK b - - 0 1', from: 'd1', to: 'f2', promotion: '', san: 'Nf2#', label: 'Mat étouffé — même motif avec les Noirs' },
  { fen: '6k1/8/8/8/8/3n4/6PP/6RK b - - 0 1', from: 'd3', to: 'f2', promotion: '', san: 'Nf2#', label: 'Mat étouffé — même motif avec les Noirs' },
  { fen: '6k1/8/8/8/4n3/8/6PP/6RK b - - 0 1', from: 'e4', to: 'f2', promotion: '', san: 'Nf2#', label: 'Mat étouffé — même motif avec les Noirs' },
  { fen: 'r1bqkb1r/pppp2pp/2n2n2/3Qp3/2B1P3/8/PPPP1PPP/RNB1K1NR w - - 0 4', from: 'd5', to: 'f7', promotion: '', san: 'Qf7#', label: 'Mat du berger' },
  { fen: 'r1bqkbQr/pppp2pp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR w - - 0 4', from: 'g8', to: 'f7', promotion: '', san: 'Qf7#', label: 'Mat du berger' },
  { fen: 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b - - 1 3', from: 'd8', to: 'h4', promotion: '', san: 'Qh4#', label: 'Mat de l\'imbécile' },
  { fen: 'rnb1kbnr/ppppqppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b - - 1 3', from: 'e7', to: 'h4', promotion: '', san: 'Qh4#', label: 'Mat de l\'imbécile' },
  { fen: 'rnb1kbnr/pppp1ppp/5q2/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b - - 1 3', from: 'f6', to: 'h4', promotion: '', san: 'Qh4#', label: 'Mat de l\'imbécile' },
  { fen: '2kr4/3n4/8/1B6/5B2/8/8/6K1 w - - 0 1', from: 'b5', to: 'a6', promotion: '', san: 'Ba6#', label: 'Mat de Boden — deux fous croisés' },
  { fen: '2kr4/3n4/8/8/2B2B2/8/8/6K1 w - - 0 1', from: 'c4', to: 'a6', promotion: '', san: 'Ba6#', label: 'Mat de Boden — deux fous croisés' },
  { fen: '2kr4/3n4/8/8/5B2/3B4/8/6K1 w - - 0 1', from: 'd3', to: 'a6', promotion: '', san: 'Ba6#', label: 'Mat de Boden — deux fous croisés' },
  { fen: '7k/R7/5N2/8/8/8/8/6K1 w - - 0 1', from: 'a7', to: 'h7', promotion: '', san: 'Rh7#', label: 'Mat arabe — tour et cavalier' },
  { fen: '7k/1R6/5N2/8/8/8/8/6K1 w - - 0 1', from: 'b7', to: 'h7', promotion: '', san: 'Rh7#', label: 'Mat arabe — tour et cavalier' },
  { fen: '7k/2R5/5N2/8/8/8/8/6K1 w - - 0 1', from: 'c7', to: 'h7', promotion: '', san: 'Rh7#', label: 'Mat arabe — tour et cavalier' },
];

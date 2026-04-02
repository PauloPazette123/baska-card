export interface Jogador {
  id: number;
  nome: string;
  imagem: string;
  chute: number;
  drible: number;
  gols: number;
  raridade: "Comum" | "Raro" | "Lendário";
}

export const deckJogadores: Jogador[] = [
  {
    id: 1,
    nome: "Lionel Messi",
    imagem: "https://s2-ge.glbimg.com/IegSwvonyRvdf0HsydbRpRAqgVs=/0x0:819x1024/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_bc8228b6673f488aa253bbcb03c80ec5/internal_photos/bs/2022/m/0/TyvyVFRZCkXuqA062mqA/whatsapp-image-2022-11-26-at-20.20.59.jpeg",
    chute: 98,
    drible: 99,
    gols: 821,
    raridade: "Lendário"
  },
  {
    id: 2,
    nome: "Cristiano Ronaldo",
    imagem: "https://startse-uploader.s3.us-east-2.amazonaws.com/medium_Texto_do_seu_paragrafo_3_5d9584fd88.jpg",
    chute: 99,
    drible: 88,
    gols: 873,
    raridade: "Lendário"
  },
  {
    id: 3,
    nome: "Neymar Jr",
    imagem: "https://agorarn.com.br/files/uploads/2022/12/20221205_foto_GETTY_neymar_jr_jogo_brasil_x_coreia_copa_do_mundo__209_.jpg",
    chute: 87,
    drible: 98,
    gols: 437,
    raridade: "Raro"
  },
  {
    id: 4,
    nome: "Kylian Mbappé",
    imagem: "https://www.planetsport.com/image-library/land/1200/k/kylian-mbappe-psg-france-3-april-2022.webp",
    chute: 92,
    drible: 94,
    gols: 344,
    raridade: "Raro"
  },
  {
    id: 5,
    nome: "Erling Haaland",
    imagem: "https://vstatic.vietnam.vn/vietnam/resource/IMAGE/2025/9/15/b24e6b4f784f405e961a2773ed1a978d",
    chute: 96,
    drible: 80,
    gols: 265,
    raridade: "Raro"
  },
  {
    id: 6,
    nome: "Kevin De Bruyne",
    imagem: "https://ansabrasil.com.br/webimages/news_base/2025/5/31/49bb76326176c65afc89719cca9dc2e9.jpg",
    chute: 88,
    drible: 85,
    gols: 164,
    raridade: "Raro"
  },
  {
    id: 7,
    nome: "Vinícius Jr",
    imagem: "https://assets.goal.com/images/v3/bltd7c33ac7cd142250/Vinicius%20Jr%20Real%20Madrid%20HIC.jpg?auto=webp&format=pjpg&width=3840&quality=60",
    chute: 85,
    drible: 96,
    gols: 123,
    raridade: "Raro"
  },
  {
    id: 8,
    nome: "Jude Bellingham",
    imagem: "https://assets.bundesliga.com/contender/2024/4/imago1034602594h.jpg?crop=0px,234px,4500px,2531px&fit=1200,675",
    chute: 84,
    drible: 88,
    gols: 98,
    raridade: "Raro"
  },
  {
    id: 9,
    nome: "Pedri",
    imagem: "https://www.sportsmole.co.uk/thumbor/zf1WUAYmzGjgAk45h69jVX3aOLU=/720x540/smart/filters:format(webp)/https%3A%2F%2Fsportsmole-media-prod.s3.gra.io.cloud.ovh.net%2Fuploads%2F2025%2F11%2Fpedri-1-6915dff3e69f6518465926.jpg",
    chute: 75,
    drible: 92,
    gols: 42,
    raridade: "Comum"
  },
  {
    id: 10,
    nome: "Gavi",
    imagem: "https://f.i.uol.com.br/fotografia/2022/11/23/1669226710637e60d612d52_1669226710_3x2_md.jpg",
    chute: 73,
    drible: 86,
    gols: 21,
    raridade: "Comum"
  }
];
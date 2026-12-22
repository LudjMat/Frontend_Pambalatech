export interface Card{
  id: number
  title: string,
  limit: number
}
export const cardList: Card[]=[
  {
    id: 1,
    title: 'Novidades',
    limit: 4
  },
  {
    id: 2,
    title: 'Mais Vendidos',
    limit: 8
  },
  // {
  //   id:3,
  //   title: 'Avaliações',
  //   limit: 2
  // }
]
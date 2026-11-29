// Formatos dos hotéis e quartos vindos da API. Só os campos que o painel usa.

export interface Hotel {
  id: number;
  name: string;
  city: string;
  pricePerNight: number;
  image?: string;
}

export interface Room {
  id: number;
  type: string;
  beds: number;
  capacity: number;
  price: number;
  availability: boolean;
  images?: string[];
}

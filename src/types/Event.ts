export interface EventImage{
    id: string
    url: string,
    order: number
}

export interface Event{
    id: string,
    name:string,
    description?: string,
    date: string,
    location: string,
    price: number,
    capacity: number
    categoryId: string,
    images: EventImage[],
}

export interface CreateEventDto {
  name: string;
  description?: string;
  price: number;
  capacity: number;
  categoryId: string,
  date: string;
  location: string;
  images?: string[];
}

export interface UpdateEventDto {
  name?: string;
  description?: string;
  price?: number;
  capacity?: number;
  categoryId?: string;
  images?: string[];
  date?: string;
  location?: string;
}
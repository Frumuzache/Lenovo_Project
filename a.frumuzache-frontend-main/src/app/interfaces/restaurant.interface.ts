import { Product  } from "./product.interface";

export interface Restaurant {
    id: number;
    name: string;
    rating: number;
    startHours: string;
    endHours: string;
    location: {
        long: number;
        lat: number;
    };
    dishes: Product[];
}
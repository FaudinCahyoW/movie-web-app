import type { Movie } from "./movie";

export interface MovieCartItem extends Movie{

    quantity?: number
}
export interface CreaturesRes {
  data: Creature[];
  message: string;
  status: number;
}

export interface Creature {
  category: string;
  common_locations?: string[];
  description: string;
  dlc: boolean;
  drops?: string[];
  edible: boolean;
  id: number;
  image: string;
  name: string;
  cooking_effect?: string;
  hearts_recovered?: number;
}

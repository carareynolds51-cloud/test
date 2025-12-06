export enum EventType {
  FLIGHT = 'FLIGHT',
  HOTEL = 'HOTEL',
  SIGHTSEEING = 'SIGHTSEEING',
  FOOD = 'FOOD',
  SHOPPING = 'SHOPPING',
  TRANSPORT = 'TRANSPORT',
  ACTIVITY = 'ACTIVITY'
}

export interface ItineraryItem {
  id: string;
  time: string;
  title: string;
  description?: string;
  location?: string;
  type: EventType;
  transportInfo?: string; // e.g., "Bus #50", "JR Platform 3"
  reservationCode?: string;
  suggestedLeaveTime?: string; // New: When to leave this spot to make the next one
  aiInsights?: AIInsight; // Populated by Gemini
}

export interface AIInsight {
  story?: string;
  mustEat?: string[];
  mustBuy?: string[];
  tips?: string[];
  weatherForecast?: string;
}

export interface DayItinerary {
  id: string;
  date: string;
  dayOfWeek: string;
  title: string; // e.g., "Day 1: Arrival"
  hotelLeaveTime?: string; // New: Recommended time to leave hotel
  items: ItineraryItem[];
}

export interface BudgetEntry {
  id: string;
  category: string;
  item: string;
  amount: number;
  currency: 'JPY' | 'TWD' | 'HKD';
  paidBy: 'P1' | 'P2' | 'Shared';
}

export interface HotelInfo {
  name: string;
  address: string;
  phone: string;
  checkIn: string;
  checkOut: string;
}

export interface FlightInfo {
  code: string;
  date: string;
  time: string;
  type: 'DEPARTURE' | 'RETURN';
}
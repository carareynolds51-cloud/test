import { DayItinerary, EventType, HotelInfo, FlightInfo } from './types';

export const HOTEL_DATA: HotelInfo = {
  name: "Hakata Tokyu REI Hotel",
  address: "1 Chome-2-23 Hakata Ekimae, Hakata Ward, Fukuoka, 812-0011",
  phone: "092-451-0109",
  checkIn: "15:00",
  checkOut: "11:00"
};

export const FLIGHT_DATA: FlightInfo[] = [
  { code: "HX640", date: "2025/12/09", time: "09:40 - 13:55", type: 'DEPARTURE' },
  { code: "HX641", date: "2025/12/14", time: "14:55 - 17:55", type: 'RETURN' }
];

export const ITINERARY_DATA: DayItinerary[] = [
  {
    id: "day1",
    date: "12/09",
    dayOfWeek: "週二",
    title: "抵達 & 聖誕市集",
    hotelLeaveTime: "15:45", 
    items: [
      { id: "d1-1", time: "13:55", title: "抵達福岡機場 (FUK)", type: EventType.FLIGHT, description: "航班 HX640 抵達" },
      { 
        id: "d1-t1", time: "14:30", title: "前往博多市區", type: EventType.TRANSPORT, 
        transportInfo: "西鐵巴士 (直達)",
        description: "1. 國際航廈 1F 巴士乘車處\n2. 搭乘：西鐵巴士 (往博多站)\n3. 下車：博多巴士總站 (Hakata Bus Terminal)\n4. 步行3分鐘至酒店"
      },
      { id: "d1-2", time: "15:00", title: "Check-in 酒店", type: EventType.HOTEL, location: "Hakata Tokyu REI Hotel", description: "辦理入住，放置行李", suggestedLeaveTime: "15:45" },
      { id: "d1-3", time: "16:00", title: "Yodobashi Camera", type: EventType.SHOPPING, location: "Yodobashi Hakata", description: "3F 遊戲區 / 4F Lopia 超市輕度採買", suggestedLeaveTime: "17:15" },
      { id: "d1-4", time: "17:30", title: "博多站前聖誕市集", type: EventType.ACTIVITY, location: "JR Hakata Station Plaza", description: "喝杯熱紅酒，欣賞著名的藍色燈海。", suggestedLeaveTime: "18:05" },
      { id: "d1-5", time: "18:15", title: "鳥貴族 博多筑紫口店", type: EventType.FOOD, location: "博多筑紫口", description: "晚餐 (已訂)", reservationCode: "需確認預約信", suggestedLeaveTime: "19:45" },
      { id: "d1-6", time: "20:00", title: "Namco 博多巴士總站店", type: EventType.ACTIVITY, location: "Hakata Bus Terminal", description: "夾娃娃或回酒店休息" },
    ]
  },
  {
    id: "day2",
    date: "12/10",
    dayOfWeek: "週三",
    title: "運河城 & 天神",
    hotelLeaveTime: "09:40",
    items: [
      { id: "d2-1", time: "10:00", title: "博多運河城 (Canal City)", type: EventType.SHOPPING, location: "Canal City Hakata", description: "橡子共和國、Jump Shop、扭蛋百貨店", suggestedLeaveTime: "11:45" },
      { 
        id: "d2-t1", time: "11:45", title: "步行前往餐廳", type: EventType.TRANSPORT, 
        transportInfo: "步行",
        description: "沿著博多運河步行或搭乘循環巴士前往博多站附近"
      },
      { id: "d2-2", time: "12:00", title: "麺屋いしヰ (Menya Ishii)", type: EventType.FOOD, location: "Hakata", description: "午餐 (已訂)", suggestedLeaveTime: "13:15" },
      { 
        id: "d2-3", time: "13:30", title: "前往天神", type: EventType.TRANSPORT, 
        transportInfo: "地鐵空港線",
        description: "1. 博多站 地鐵空港線 (Kuko Line)\n2. 月台：2號月台 (往天神/姪浜)\n3. 下車：天神站\n4. 出口：西口/7號出口直結 Parco"
      },
      { id: "d2-4", time: "14:00", title: "天神 PARCO (本館)", type: EventType.SHOPPING, location: "Tenjin Parco", description: "8F Chiikawa Land, Kiddy Land, 7F One Piece", suggestedLeaveTime: "15:50" },
      { id: "d2-5", time: "16:00", title: "配眼鏡 & 地下街", type: EventType.SHOPPING, location: "Tenjin Underground Shopping Center", description: "JINS/Zoff 配眼鏡，逛地下街", suggestedLeaveTime: "19:00" },
      { id: "d2-6", time: "19:30", title: "One Karubi PREMIUM 中洲", type: EventType.FOOD, location: "Nakasu", description: "國產牛燒肉吃到飽 (已訂)" },
    ]
  },
  {
    id: "day3",
    date: "12/11",
    dayOfWeek: "週四",
    title: "門司港 & 小倉",
    hotelLeaveTime: "09:30",
    items: [
      { 
        id: "d3-1", time: "10:00", title: "前往門司港", type: EventType.TRANSPORT, 
        transportInfo: "JR 鹿兒島本線 (快速)",
        description: "1. 博多站 JR線改札口\n2. 搭乘：區間快速/快速 (往門司港)\n3. 下車：門司港站 (終點站)" 
      },
      { id: "d3-2", time: "11:30", title: "門司港懷舊區", type: EventType.SIGHTSEEING, location: "Mojiko Retro", description: "散步、拍照 (車站、舊海關)", suggestedLeaveTime: "12:30" },
      { id: "d3-3", time: "12:30", title: "午餐：門司港燒咖哩", type: EventType.FOOD, location: "Mojiko Curry", description: "推薦：BEAR FRUITS 或 伽哩本舖", suggestedLeaveTime: "13:40" },
      { 
        id: "d3-4", time: "14:00", title: "前往小倉", type: EventType.TRANSPORT, 
        transportInfo: "JR 鹿兒島本線",
        description: "1. 門司港站\n2. 搭乘：普通/快速 (往博多/久留米)\n3. 下車：小倉站 (約15分鐘)"
      },
      { id: "d3-5", time: "14:30", title: "小倉漫遊", type: EventType.SIGHTSEEING, location: "Kokura Castle", description: "小倉城、魚町銀天街夾娃娃", suggestedLeaveTime: "17:45" },
      { 
        id: "d3-6", time: "18:00", title: "返回博多", type: EventType.TRANSPORT, 
        transportInfo: "特急 Sonic / 新幹線",
        description: "1. 小倉站\n2. 推薦搭乘：特急 Sonic (約45分) 或 新幹線 (約15分，較貴)\n3. 下車：博多站"
      },
      { id: "d3-7", time: "19:00", title: "晚餐：博多拉麵街", type: EventType.FOOD, location: "Hakata Station", description: "Shin-Shin 或 一幸舍 (自由覓食)" },
    ]
  },
  {
    id: "day4",
    date: "12/12",
    dayOfWeek: "週五",
    title: "熊本 (文化與魯夫)",
    hotelLeaveTime: "09:30",
    items: [
      { 
        id: "d4-1", time: "10:00", title: "前往熊本", type: EventType.TRANSPORT, 
        transportInfo: "九州新幹線 (Sakura/Tsubame)",
        description: "1. 博多站 新幹線改札口\n2. 搭乘：Sakura 或 Tsubame 號\n3. 下車：熊本站 (約40分鐘)"
      },
      { 
        id: "d4-t2", time: "10:45", title: "前往水前寺", type: EventType.TRANSPORT, 
        transportInfo: "熊本市電 A系統",
        description: "1. 熊本站前 電車站\n2. 搭乘：A系統 (往健軍町)\n3. 下車：水前寺公園\n4. 步行約 4 分鐘"
      },
      { id: "d4-2", time: "10:50", title: "水前寺成趣園", type: EventType.SIGHTSEEING, location: "Suizenji Jojuen Garden", description: "日式庭園、抹茶體驗", suggestedLeaveTime: "11:45" },
      { 
         id: "d4-t3", time: "11:45", title: "前往縣廳", type: EventType.TRANSPORT, 
         transportInfo: "步行/巴士",
         description: "建議步行 (約15分鐘) 或搭乘巴士前往 熊本縣廳"
      },
      { id: "d4-3", time: "12:15", title: "熊本縣廳 (魯夫銅像)", type: EventType.SIGHTSEEING, location: "Kumamoto Prefectural Office", description: "朝聖魯夫銅像 (銀杏大道)", suggestedLeaveTime: "12:45" },
      { 
        id: "d4-t4", time: "12:45", title: "前往市區午餐", type: EventType.TRANSPORT, 
        transportInfo: "巴士/市電",
        description: "前往 通町筋/辛島町 區域用餐"
      },
      { id: "d4-4", time: "13:15", title: "午餐：勝烈亭 或 菅乃屋", type: EventType.FOOD, location: "Kumamoto City", description: "炸豬排 或 馬肉料理 (市區)", suggestedLeaveTime: "14:45" },
      { id: "d4-5", time: "15:00", title: "熊本城 & 城彩苑", type: EventType.SIGHTSEEING, location: "Kumamoto Castle", description: "參觀天守閣與城下町", suggestedLeaveTime: "17:30" },
      { 
        id: "d4-6", time: "18:00", title: "返回博多", type: EventType.TRANSPORT, 
        transportInfo: "九州新幹線",
        description: "熊本站 -> 博多站"
      },
    ]
  },
  {
    id: "day5",
    date: "12/13",
    dayOfWeek: "週六",
    title: "鰻魚、teamLab & 潮牌",
    hotelLeaveTime: "11:00",
    items: [
      { id: "d5-1", time: "11:30", title: "ひつまぶし和食備長", type: EventType.FOOD, location: "Nakasu Kawabata", description: "名古屋名物鰻魚飯三吃 (已訂)", suggestedLeaveTime: "12:50" },
      { 
        id: "d5-t1", time: "13:00", title: "前往 teamLab (E-ZO)", type: EventType.TRANSPORT, 
        transportInfo: "地鐵空港線 + 步行",
        description: "1. 步行至 中洲川端站\n2. 搭乘：地鐵空港線 (往姪浜/唐津)\n3. 下車：唐人町站 (Tojinmachi)\n4. 出口：3號出口 (跟隨指標/人群步行約15分鐘至巨蛋旁)"
      },
      { id: "d5-2", time: "13:30", title: "teamLab Forest Fukuoka", type: EventType.ACTIVITY, location: "BOSS E・ZO FUKUOKA", description: "沉浸式光影藝術，捕捉與森林的互動 (建議預先購票)", suggestedLeaveTime: "15:00" },
      { 
        id: "d5-3", time: "15:15", title: "前往天神大名", type: EventType.TRANSPORT, 
        transportInfo: "西鐵巴士",
        description: "1. PayPay Dome 巴士站\n2. 搭乘：西鐵巴士 (往天神方向)\n3. 下車：天神北/天神三丁目\n4. 步行至大名區域"
      },
      { id: "d5-4", time: "15:45", title: "天神大名潮牌巡禮", type: EventType.SHOPPING, location: "Daimyo, Chuo Ward", description: "Onitsuka Tiger, The North Face, On (Billy's/Atmos)", suggestedLeaveTime: "19:00" },
      { id: "d5-5", time: "19:30", title: "博多華味鳥", type: EventType.FOOD, location: "Hakata", description: "博多水炊雞肉鍋 (晚餐)" },
      { id: "d5-6", time: "21:00", title: "打包行李", type: EventType.ACTIVITY, location: "Hotel", description: "準備回程" },
    ]
  },
  {
    id: "day6",
    date: "12/14",
    dayOfWeek: "週日",
    title: "離開博多",
    hotelLeaveTime: "11:00",
    items: [
      { id: "d6-1", time: "11:30", title: "博多站最後採買", type: EventType.SHOPPING, location: "Ming Station Mall", description: "Ming 商店街買伴手禮 (也可補逛 Pokemon Center)", suggestedLeaveTime: "12:15" },
      { 
        id: "d6-2", time: "12:30", title: "前往機場", type: EventType.TRANSPORT, 
        transportInfo: "地鐵/巴士",
        description: "推薦：博多巴士總站搭乘直達巴士前往國際航廈 (省去國內線轉接駁車麻煩)"
      },
      { id: "d6-3", time: "14:55", title: "航班 HX641 起飛", type: EventType.FLIGHT, description: "返回溫暖的家" },
    ]
  }
];
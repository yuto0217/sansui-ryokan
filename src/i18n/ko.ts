import type { Content } from './types'

export const ko: Content = {
  meta: {
    title: '산스이 료칸｜산속의 온천 료칸 (샘플 사이트)',
    description:
      '산속의 온천 료칸 ‘산스이 료칸’의 샘플 사이트입니다. 료칸, 사진, 요금 등은 모두 가상이며, Site Create의 제작 예시입니다.',
  },
  demo: {
    notice: '이 사이트는 Site Create가 제작한 샘플입니다. 료칸, 사진, 요금 등은 모두 가상입니다.',
    link: 'Site Create 보기',
  },
  innName: '산스이 료칸',
  nav: { about: '소개', rooms: '객실', onsen: '온천', cuisine: '요리', access: '오시는 길', reserve: '예약' },
  ui: { menu: '메뉴', language: '언어', menuOpen: '메뉴 열기', menuClose: '메뉴 닫기', skip: '본문으로 건너뛰기' },
  hero: {
    title: ['산속에서,', '조용한 시간을.'],
    lead: '원천 그대로의 노천탕과 계절 가이세키 요리. 객실 8개의 작은 료칸에서 여유롭게 머물러 보세요.',
    primary: '빈방 확인・예약',
    secondary: '객실 보기',
  },
  about: {
    heading: '계곡의 물소리와 사계절의 산에 안겨',
    lead: '산스이 료칸은 계곡을 따라 자리한 객실 8개의 작은 온천 료칸입니다. 봄의 신록, 여름의 강바람, 가을의 단풍, 겨울의 설경 온천. 계절마다 모습을 바꾸는 산의 풍경과 정성 어린 대접으로 맞이합니다.',
    points: [
      { value: '객실 8개', label: '작은 료칸만의 세심한 대접' },
      { value: '원천 그대로', label: '노천탕과 실내탕' },
      { value: '지역 식재료', label: '계절 가이세키 요리' },
    ],
  },
  rooms: {
    heading: '객실',
    lead: '모든 객실에서 산과 계곡의 풍경을 즐기실 수 있습니다.',
    sizeLabel: '넓이',
    capacityLabel: '정원',
    items: [
      {
        name: '산 전망 화실',
        size: '다다미 10장＋창가 공간',
        capacity: '2～4명',
        features: ['창밖으로 펼쳐지는 산 풍경', 'Wi-Fi・에어컨 완비'],
        price: '1인 18,000엔～',
      },
      {
        name: '노천탕 딸린 화양실',
        size: '다다미 8장＋트윈 침대',
        capacity: '2～3명',
        features: ['객실 전용 노천탕', '침대에서 편안한 휴식'],
        price: '1인 32,000엔～',
      },
    ],
  },
  onsen: {
    heading: '온천',
    lead: '료칸 부지에서 솟아나는 원천을 물을 섞거나 데우지 않고 그대로 흘려보냅니다. 계절의 풍경을 바라보며 여유롭게 온천을 즐겨 보세요.',
    facts: [
      { label: '천질', value: '단순 온천 (부드러운 감촉)' },
      { label: '이용 시간', value: '15:00～24:00／6:00～9:30' },
      { label: '전세탕', value: '1회 45분・예약제 (무료)' },
    ],
  },
  cuisine: {
    heading: '요리',
    lead: '지역의 산과 강에서 나는 식재료로, 계절마다 메뉴가 바뀌는 가이세키 요리를 준비합니다.',
    items: [
      { label: '저녁 식사', value: '18:00～／개별 식사 공간' },
      { label: '아침 식사', value: '7:30～9:00／일본식 아침 식사' },
      { label: '알레르기', value: '예약 시 알려 주세요. 가능한 한 대응하겠습니다.' },
    ],
  },
  plans: {
    heading: '숙박 플랜',
    note: '요금은 샘플입니다 (1박 2식 포함, 2인 1실 이용 시 1인 요금, 세금 포함).',
    perPerson: '1인',
    items: [
      { name: '스탠다드 플랜', desc: '산 전망 화실과 계절 가이세키 요리', price: '18,000엔～' },
      { name: '기념일 플랜', desc: '케이크와 지역 사케 선물 포함', price: '24,000엔～' },
      { name: '노천탕 딸린 객실 플랜', desc: '객실 노천탕에서 여유롭게', price: '32,000엔～' },
    ],
  },
  guide: {
    heading: '이용 안내',
    items: [
      { label: '체크인', value: '15:00～18:00' },
      { label: '체크아웃', value: '～10:00' },
      { label: '결제', value: '현금・신용카드・QR 코드 결제' },
      { label: '송영', value: '가까운 역에서 무료 송영 (예약 필요)' },
    ],
  },
  access: {
    heading: '오시는 길',
    address: '일본 산스이 온천 1-2-3 (가상 주소)',
    routes: [
      { label: '자동차', value: '가까운 IC에서 약 30분 (무료 주차장 10대)' },
      { label: '전철', value: '‘산스이 온천역’에서 송영 차량으로 약 10분' },
    ],
    map: '지도 (샘플)',
  },
  reserve: {
    heading: '예약・문의',
    lead: '빈방 확인이나 예약은 전화 또는 온라인으로 편하게 문의해 주세요.',
    phoneLabel: '전화',
    phone: '+81-00-000-0000',
    hours: '접수 9:00～20:00 (일본 시간)',
    online: '온라인으로 빈방 보기',
    onlineNote: '샘플 사이트이므로 전화번호와 버튼은 사용할 수 없습니다.',
  },
  footer: { credit: '제작: Site Create (샘플 사이트)' },
}

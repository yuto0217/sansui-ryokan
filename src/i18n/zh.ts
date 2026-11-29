import type { Content } from './types'

/** 中文（简体） */
export const zh: Content = {
  meta: {
    title: '山翠之宿｜山间温泉旅馆（示例网站）',
    description: '山间温泉旅馆“山翠之宿”的示例网站。旅馆、照片和价格均为虚构，是 Site Create 的网站制作示例。',
  },
  demo: {
    notice: '本网站是 Site Create 制作的示例网站。旅馆、照片和价格等均为虚构。',
    link: '访问 Site Create',
  },
  innName: '山翠之宿',
  nav: { about: '旅馆介绍', rooms: '客房', onsen: '温泉', cuisine: '餐饮', access: '交通', reserve: '预订' },
  ui: { menu: '菜单', language: '语言', menuOpen: '打开菜单', menuClose: '关闭菜单', skip: '跳到正文' },
  hero: {
    title: ['在山间，', '享受宁静时光。'],
    lead: '源泉直供的露天温泉与时令会席料理。在仅有8间客房的小旅馆里，悠闲地度过时光。',
    primary: '查看空房・预订',
    secondary: '查看客房',
  },
  about: {
    heading: '溪流潺潺，四季群山环抱',
    lead: '山翠之宿是一家坐落在溪流旁、仅有8间客房的小型温泉旅馆。春天的新绿、夏天的河风、秋天的红叶、冬天的雪景温泉——我们以随季节变化的山景和用心的款待迎接您的到来。',
    points: [
      { value: '8间客房', label: '小旅馆特有的贴心服务' },
      { value: '源泉直供', label: '露天温泉与室内温泉' },
      { value: '当地食材', label: '时令会席料理' },
    ],
  },
  rooms: {
    heading: '客房',
    lead: '每间客房都能欣赏到群山与溪流的景色。',
    sizeLabel: '面积',
    capacityLabel: '人数',
    items: [
      {
        name: '山景和室',
        size: '10张榻榻米＋窗边休息区',
        capacity: '2～4人',
        features: ['从窗户可眺望群山', '配备 Wi-Fi 和空调'],
        price: '每人 18,000日元起',
      },
      {
        name: '带露天温泉的和洋式客房',
        size: '8张榻榻米＋双床',
        capacity: '2～3人',
        features: ['客房内设专属露天温泉', '可在床上舒适休息'],
        price: '每人 32,000日元起',
      },
    ],
  },
  onsen: {
    heading: '温泉',
    lead: '从旅馆内涌出的源泉不加水、不加热，直接注入浴池。请一边欣赏四季景色，一边悠闲地享受温泉。',
    facts: [
      { label: '泉质', value: '单纯温泉（肌肤触感柔和）' },
      { label: '入浴时间', value: '15:00～24:00／6:00～9:30' },
      { label: '包租浴池', value: '每次45分钟・需预约（免费）' },
    ],
  },
  cuisine: {
    heading: '餐饮',
    lead: '使用当地的山珍与河鲜，为您准备随季节更换菜单的会席料理。',
    items: [
      { label: '晚餐', value: '18:00起／包间用餐' },
      { label: '早餐', value: '7:30～9:00／日式早餐' },
      { label: '过敏', value: '请在预订时告知，我们将尽可能配合。' },
    ],
  },
  plans: {
    heading: '住宿方案',
    note: '价格为示例（含晚餐和早餐，2人1间时的每人价格，含税）。',
    perPerson: '每人',
    items: [
      { name: '标准方案', desc: '山景和室与时令会席料理', price: '18,000日元起' },
      { name: '纪念日方案', desc: '附赠蛋糕与当地清酒', price: '24,000日元起' },
      { name: '带露天温泉客房方案', desc: '在客房的露天温泉中放松', price: '32,000日元起' },
    ],
  },
  guide: {
    heading: '入住须知',
    items: [
      { label: '入住', value: '15:00～18:00' },
      { label: '退房', value: '10:00之前' },
      { label: '付款方式', value: '现金・信用卡・二维码支付' },
      { label: '接送', value: '提供从最近车站的免费接送（需预约）' },
    ],
  },
  access: {
    heading: '交通',
    address: '日本 山翠温泉 1-2-3（虚构地址）',
    routes: [
      { label: '自驾', value: '从最近的高速公路出口约30分钟（免费停车场10个车位）' },
      { label: '电车', value: '从“山翠温泉站”乘接送车约10分钟' },
    ],
    map: '地图（示例）',
  },
  reserve: {
    heading: '预订・咨询',
    lead: '查询空房或预订，请致电或在线预订。',
    phoneLabel: '电话',
    phone: '+81-00-000-0000',
    hours: '受理时间 9:00～20:00（日本时间）',
    online: '在线查看空房',
    onlineNote: '本网站为示例网站，电话号码和按钮无法使用。',
  },
  footer: { credit: '网站制作：Site Create（示例网站）' },
}

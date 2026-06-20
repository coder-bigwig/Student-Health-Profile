const LATEST_PROFILE_KEY = 'health_profile_latest'
const HISTORY_KEY = 'health_profile_history'
const BMI_KEY = 'bmi_latest'

// 读取缓存时做容错处理，避免 localStorage 数据损坏导致页面崩溃。
function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

// 最近一次健康画像用于画像报告页直接展示。
export function getLatestProfile() {
  return readJson(LATEST_PROFILE_KEY, null)
}

export function saveLatestProfile(profile) {
  writeJson(LATEST_PROFILE_KEY, profile)
}

// 历史记录用于趋势对比和记录追踪页面展示。
export function getHistoryRecords() {
  return readJson(HISTORY_KEY, [])
}

export function addHistoryRecord(profile) {
  const records = getHistoryRecords()
  // 只保留最近 20 条记录，避免浏览器缓存无限增长。
  const nextRecords = [profile, ...records].slice(0, 20)
  writeJson(HISTORY_KEY, nextRecords)
}

export function clearHistoryRecords() {
  // 清空历史时同步移除最近画像，保证页面状态一致。
  localStorage.removeItem(HISTORY_KEY)
  localStorage.removeItem(LATEST_PROFILE_KEY)
}

// BMI 可以独立计算并保存，历史页会显示最近一次 BMI 结果。
export function getLatestBmi() {
  return readJson(BMI_KEY, null)
}

export function saveLatestBmi(record) {
  writeJson(BMI_KEY, record)
}

export { BMI_KEY, HISTORY_KEY, LATEST_PROFILE_KEY }

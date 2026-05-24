// util.ts
// 工具函数模块：提供通用的工具方法

/**
 * formatTime: 格式化日期时间为指定格式
 * @param date: Date对象，要格式化的日期
 * @returns: 格式化后的字符串，格式为 "YYYY/MM/DD HH:mm:ss"
 *
 * 示例：formatTime(new Date()) 返回 "2023/10/01 12:30:45"
 */
export const formatTime = (date: Date) => {
  // 获取日期的各个组成部分
  const year = date.getFullYear()     // 获取年份（如：2023）
  const month = date.getMonth() + 1  // 获取月份（0-11，所以需要+1）
  const day = date.getDate()          // 获取日期（1-31）
  const hour = date.getHours()        // 获取小时（0-23）
  const minute = date.getMinutes()    // 获取分钟（0-59）
  const second = date.getSeconds()    // 获取秒数（0-59）

  // 将日期和时间部分分别处理
  // map会对数组每个元素执行formatNumber函数
  // [year, month, day] → ["2023", "10", "01"]
  // join('/') → "2023/10/01"
  const dateStr = [year, month, day].map(formatNumber).join('/')

  // [hour, minute, second] → ["12", "30", "45"]
  // join(':') → "12:30:45"
  const timeStr = [hour, minute, second].map(formatNumber).join(':')

  // 组合成最终格式：日期 + 空格 + 时间
  return dateStr + ' ' + timeStr
}

/**
 * formatNumber: 格式化单个数字为两位字符串
 * @param n: number，要格式化的数字
 * @returns: 格式化后的字符串
 *
 * 原理：如果数字小于10（即只有个位），在前面补0
 * 例如：1 → "01"，10 → "10"，25 → "25"
 *
 * 实现原理：
 * - n.toString() 将数字转为字符串
 * - s[1] 检查字符串是否有第二位（即判断是否>=10）
 * - 如果有第二位，直接返回原字符串（如 "10"）
 * - 如果只有一位，补0后返回（如 "1" → "01"）
 */
const formatNumber = (n: number) => {
  const s = n.toString()
  // 等同于：return s.length === 1 ? '0' + s : s
  // 但使用了更简洁的写法，利用了字符串索引的特性
  return s[1] ? s : '0' + s
}

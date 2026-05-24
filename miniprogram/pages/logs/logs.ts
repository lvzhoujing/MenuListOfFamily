// logs.ts
// 日志页面：用于展示小程序的访问日志记录

// 【方式1】使用CommonJS语法导入工具函数
// const util = require('../../utils/util.js')

// 【方式2】使用ES6模块语法导入工具函数（推荐）
// 从utils工具模块导入formatTime格式化时间函数
import { formatTime } from '../../utils/util'

// Component: 定义日志页面组件
Component({
  // data: 页面的响应式数据
  data: {
    // logs: 存储格式化后的日志数组
    // 每个日志项包含date（格式化日期）和timeStamp（原始时间戳）
    logs: [],
  },

  // lifetimes: 组件的生命周期函数
  // 用于监听组件从DOM中插入或移除的时刻
  lifetimes: {
    // attached: 当组件实例进入页面节点树时执行
    // 类似于Vue的mounted或React的componentDidMount
    // 适合在这里进行页面初始化数据的获取
    attached() {
      // 【步骤1】从本地存储同步获取日志数组
      // wx.getStorageSync('logs') 读取在app.ts中保存的访问时间戳数组
      const logsArray = wx.getStorageSync('logs') || []

      // 【步骤2】将原始时间戳数组转换为格式化后的日志对象数组
      // 使用map遍历数组，对每个时间戳进行格式化处理
      this.setData({
        logs: logsArray.map((log: string) => {
          return {
            // date: 格式化的日期时间字符串（如 "2023/10/01 12:30:45"）
            date: formatTime(new Date(log)),
            // timeStamp: 保留原始的Unix时间戳（毫秒）
            timeStamp: log
          }
        }),
      })
    }
  },
})

// app.ts
// 应用入口文件，定义了小程序的整体配置和全局数据
App<IAppOption>({
  // 全局数据对象，用于存储需要在页面间共享的数据
  globalData: {},

  // onLaunch: 小程序初始化时执行的钩子函数（类似Vue的created生命周期）
  // 只会在小程序冷启动时执行一次，热启动不会触发
  onLaunch() {
    // 【步骤1】获取本地存储的日志记录数组
    // wx.getStorageSync() 是同步获取本地缓存的方法
    // 如果没有缓存记录，则返回空数组
    const logs = wx.getStorageSync('logs') || []

    // 【步骤2】将当前时间戳添加到日志数组的最前面
    // unshift() 方法会将新元素添加到数组的开头
    logs.unshift(Date.now())

    // 【步骤3】将更新后的日志数组保存到本地存储
    // wx.setStorageSync() 是同步写入本地缓存的方法
    wx.setStorageSync('logs', logs)

    // 【步骤4】调用微信登录接口获取临时登录凭证code
    // 这个code是临时的，用于后端服务器向微信服务器换取用户的openid和session_key
    wx.login({
      success: res => {
        // 打印登录凭证code，用于调试
        console.log(res.code)
        // 【步骤5】将code发送到自己的后台服务器
        // 后台服务器用这个code向微信接口换取：
        // - openId: 用户在当前小程序的唯一标识
        // - sessionKey: 会话密钥，用于数据校验
        // - unionId: 用户在开放平台的唯一标识（需绑定开放平台）
      },
    })
  },
})

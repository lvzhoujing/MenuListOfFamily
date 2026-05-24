Page({
  data: {
    category: '',
    menuItems: []
  },

  onLoad(options: any) {
    const categoryData: any = {
      '炒菜': ['宫保鸡丁', '鱼香肉丝', '红烧茄子', '番茄炒蛋', '蒜蓉西兰花', '干煸四季豆'],
      '炖菜': ['红烧肉', '糖醋排骨', '清炖鸡汤', '冬瓜排骨汤', '番茄牛肉汤', '萝卜炖牛腩'],
      '油炸': ['炸鸡腿', '炸薯条', '炸丸子', '糖醋里脊', '香煎带鱼', '炸鸡米花'],
      '烧烤': ['烤羊肉串', '烤牛排', '烤鸡翅', '烤茄子', '烤玉米', '烤五花肉'],
      '主食': ['蛋炒饭', '兰州拉面', '肉包子', '馒头', '水饺', '扬州炒饭']
    }
    
    let category = options.category || '炒菜'
    category = decodeURIComponent(category)
    this.setData({
      category: category,
      menuItems: categoryData[category] || []
    })
  },

  goBack() {
    wx.navigateBack()
  }
})

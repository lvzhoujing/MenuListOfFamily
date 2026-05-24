Page({
  data: {
    categories: ['炒菜', '炖菜', '油炸', '烧烤', '主食'],
    currentIndex: 0,
    menuItems: [
      { name: '宫保鸡丁', icon: '🥜' },
      { name: '鱼香肉丝', icon: '🐟' },
      { name: '红烧茄子', icon: '🍆' },
      { name: '番茄炒蛋', icon: '🍅' },
      { name: '蒜蓉西兰花', icon: '🥦' },
      { name: '干煸四季豆', icon: '🫘' }
    ]
  },

  onLoad() {
    this.updateMenuItems(0)
  },

  selectCategory(e: any) {
    const index = e.currentTarget.dataset.index
    this.setData({
      currentIndex: index
    })
    this.updateMenuItems(index)
  },

  goToDish(e: any) {
    const name = e.currentTarget.dataset.name
    wx.navigateTo({
      url: `/pages/dish-detail/dish-detail?name=${name}`
    })
  },

  updateMenuItems(index: number) {
    let menuItems: { name: string; icon: string }[] = []
    
    if (index === 0) {
      menuItems = [
        { name: '宫保鸡丁', icon: '🥜' },
        { name: '鱼香肉丝', icon: '🐟' },
        { name: '红烧茄子', icon: '🍆' },
        { name: '番茄炒蛋', icon: '🍅' },
        { name: '蒜蓉西兰花', icon: '🥦' },
        { name: '干煸四季豆', icon: '🫘' }
      ]
    } else if (index === 1) {
      menuItems = [
        { name: '红烧肉', icon: '🥩' },
        { name: '糖醋排骨', icon: '🦴' },
        { name: '清炖鸡汤', icon: '🍗' },
        { name: '冬瓜排骨汤', icon: '🍖' },
        { name: '番茄牛肉汤', icon: '🥘' },
        { name: '萝卜炖牛腩', icon: '🐮' }
      ]
    } else if (index === 2) {
      menuItems = [
        { name: '炸鸡腿', icon: '🍗' },
        { name: '炸薯条', icon: '🍟' },
        { name: '炸丸子', icon: '🧆' },
        { name: '糖醋里脊', icon: '🥓' },
        { name: '香煎带鱼', icon: '🐠' },
        { name: '炸鸡米花', icon: '🍿' }
      ]
    } else if (index === 3) {
      menuItems = [
        { name: '烤羊肉串', icon: '🍢' },
        { name: '烤牛排', icon: '🥩' },
        { name: '烤鸡翅', icon: '🍗' },
        { name: '烤茄子', icon: '🍆' },
        { name: '烤玉米', icon: '🌽' },
        { name: '烤五花肉', icon: '🥓' }
      ]
    } else if (index === 4) {
      menuItems = [
        { name: '蛋炒饭', icon: '🍚' },
        { name: '兰州拉面', icon: '🍜' },
        { name: '肉包子', icon: '🥟' },
        { name: '馒头', icon: '🥖' },
        { name: '水饺', icon: '🥟' },
        { name: '扬州炒饭', icon: '🍛' }
      ]
    }
    
    this.setData({
      menuItems: menuItems
    })
  }
})
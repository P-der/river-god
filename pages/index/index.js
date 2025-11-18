// index.js
// 获取应用实例
const app = getApp()

Page({
  data: {
    menuList: [],
    food: "神马",
    isStart: false,
    touchx: 0,
    touchy: 0,
    status: 'pause',  // pause | play
    timer: null
  },
  onShow()   {
    let menuList = wx.getStorageSync('menuList') || []
    if(!menuList.length)  {
      menuList = [{
        id: 1,
        name: '锅包肉',
      },
      {
        id: 2,
        name: '地三鲜',
      }];
      wx.setStorageSync('menuList', menuList);
    }
    this.setData({
      menuList,
    })
  },
  onHide() {
    this.data.timer && clearInterval(this.data.timer)
    this.setData({
      timer: null,
      status: 'pause',
      food: "神马",
      isStart: false,
      touchx: 0,
      touchy: 0,
    })
  },
  changeOther() {
    this.setData({
      isStart: true,
    })
    if(this.data.status === 'pause') {
      this.setData({
        status: 'run'
      })
      const timer = setInterval(()=> {
        let menuList = this.data.menuList
        let index = Math.floor(Math.random()* menuList.length)
        this.setData({
          food: menuList[index].name
        })
      }, 16)
      this.setData({
        timer,
      })
    }else {
      clearInterval(this.data.timer)
      this.setData({
        timer: null,
        status: 'pause'
      })
    }
  },
  touchStart(e) {
    this.setData({
      touchx: e.changedTouches[0].clientX,
      touchy: e.changedTouches[0].clientY
    })
  },
  touchEnd(e) {
      const x = e.changedTouches[0].clientX;
      const y = e.changedTouches[0].clientY;
      if (x - this.data.touchx > 50 && Math.abs(y - this.data.touchy) < 50) {      //右滑
        // console.log('right')
      } else if (x - this.data.touchx < -50 && Math.abs(y - this.data.touchy) < 50) {   //左滑
        wx.navigateTo({
          url: '../menu/menu'
        })
      }
  }
})

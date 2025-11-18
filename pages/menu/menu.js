// index.js
// 获取应用实例
const app = getApp()
import {wxuuid} from '../../utils/util'
Page({
  data: {
    menuList:[],
    touchx: 0,
    touchy: 0,
    currentTouche: {
      x: 0,
      y: 0
    },
    offset: 20,
  },
  onLoad() {
    let menuList = wx.getStorageSync('menuList')|| [{
      id: 1,
      name: '锅包肉',
    },
    {
      id: 2,
      name: '地三鲜',
    }];
    this.setData({
      menuList,
    })
  },
  onUnload() {
    wx.setStorageSync('menuList', this.data.menuList)
  },
  touchStart(e) {
    this.setData({
      touchx: e.changedTouches[0].clientX,
      touchy: e.changedTouches[0].clientY
    })
  },
  touchEnd(e) {
    console.log(this.data)
      const x = e.changedTouches[0].clientX;
      const y = e.changedTouches[0].clientY;
      if (x - this.data.touchx > 50 && Math.abs(y - this.data.touchy) < 50) {      //右滑
        
      } else if (x - this.data.touchx < -50 && Math.abs(y - this.data.touchy) < 50) {   //左滑
        // wx.navigateTo({
        //   url: '../index/index'
        // })
      }
  },
  handleDeleteProduct(e) {
    let menuList = this.data.menuList;
    let { id } = e.currentTarget.dataset;
    let index = menuList.findIndex(item => item.id == id);
    menuList.splice(index, 1);
    this.setData({
      menuList: menuList,
    })
  },
  handleAddProduct(e) {
    wx.showModal({
      title: "添加食物",
      editable: true,
      placeholderText: "输入添加的食物",
      success: ({content, confirm})=> {
        if(confirm) {
          if(this.isvaild(content)) {
            this.addFoodToMenu(content)
          }
        }
      }
    })
  },
  isvaild(food)  {
    if(!food) {
      wx.showToast({
        title: '没有输入食物名字呦',
        duration: 2000,
        icon: 'none'
      })
      return false;      
    }
    if(this.data.menuList.find(item => item.name === food)) {
      wx.showToast({
        title: '已经有了这个食物呦',
        duration: 2000,
        icon: 'none'
      })
      return false;  
    }
    return true;
  },
  addFoodToMenu(food) {
    const menuList = this.data.menuList;
    let uuid = wxuuid()
    menuList.push({
      id:uuid,
      name:food
    })
    this.setData({
      menuList,
    })
  }
})

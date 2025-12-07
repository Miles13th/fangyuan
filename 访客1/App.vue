<script>
export default {
  onLaunch: function() {
    console.log('App Launch')
  },
  onShow: function() {
    console.log('App Show')
  },
  onHide: function() {
    console.log('App Hide')
  }
}
</script>

<style>
/*每个页面公共css */
page {
  background-color: #ffffff;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

/* 全局样式重置 */
* {
  box-sizing: border-box;
}

/* 通用按钮样式 */
.btn-primary {
  background: #48b1eb;
  color: #ffffff;
  border-radius: 9999px;
  border: none;
  font-size: 14px;
  padding: 12px 24px;
}

.btn-primary:active {
  opacity: 0.8;
}

/* 通用输入框样式 */
.input-field {
  border: 1px solid #cccccc;
  border-radius: 8px;
  padding: 12px 16px;
  font-size: 14px;
  background-color: #ffffff;
}

.input-field:focus {
  border-color: #48b1eb;
  outline: none;
}
</style>



export default typeof definePageConfig === 'function'
  ? definePageConfig({ navigationBarTitleText: '机械臂控制' })
  : { navigationBarTitleText: '机械臂控制' }

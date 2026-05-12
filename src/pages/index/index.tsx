import { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import { Button } from '@/components/ui/button'
import {
  CircleAlert,
  Wifi,
  Power,
  RotateCw,
  Move,
  Hexagon,
  Dumbbell,
  Hand,
  Clock,
  CornerDownRight,
  Settings,
  Monitor,
  Cpu,
  MemoryStick,
  Menu,
  ShieldAlert
} from 'lucide-react-taro'

export default function Index() {
  // 状态管理
  const [isEmergencyStop, setIsEmergencyStop] = useState(false)
  const [isServoEnabled, setIsServoEnabled] = useState(false)
  const [selectedArm, setSelectedArm] = useState<'left' | 'right'>('right')
  const [selectedMode, setSelectedMode] = useState<string | null>(null)
  const [selectedControl, setSelectedControl] = useState<'manual' | 'engineer'>('manual')
  const [showEmergencyDialog, setShowEmergencyDialog] = useState(false)

  // 坐标数据
  const coordinates = {
    x: 450.22,
    y: -120.45,
    z: 320.88,
    a: 0.02,
    b: 179.95,
    gamma: -0.01
  }

  // 外力数据
  const forces = {
    fx: 0.12,
    fy: -0.05,
    fz: 2.30,
    tx: 0.01,
    ty: -0.02,
    tz: 0.00
  }

  // 关节数据
  const joints = [
    { name: 'J1', angle: 15.0, torque: 2.1, current: 0.5 },
    { name: 'J2', angle: -45.2, torque: 12.5, current: 2.8 },
    { name: 'J3', angle: 0.0, torque: 5.8, current: 1.2 },
    { name: 'J4', angle: 90.5, torque: 3.2, current: 0.8 },
    { name: 'J5', angle: 0.0, torque: 1.1, current: 0.4 },
    { name: 'J6', angle: -10.2, torque: 0.8, current: 0.3 },
    { name: 'J7', angle: 0.0, torque: 0.2, current: 0.1 }
  ]

  // 模式列表
  const modes = [
    { id: 'impedance', label: '关节阻抗', icon: RotateCw, color: '#25d8ff' },
    { id: 'joint', label: '单关节运动', icon: Move, color: '#25d8ff' },
    { id: 'cartesian-impedance', label: '笛卡尔阻抗', icon: Hexagon, color: '#25d8ff' },
    { id: 'cartesian-force', label: '笛卡尔力控', icon: Dumbbell, color: '#25d8ff' },
    { id: 'zero-drag', label: '零力拖动', icon: Hand, color: '#25d8ff' },
    { id: 'trajectory', label: '轨迹复现', icon: Clock, color: '#25d8ff' },
    { id: 'cartesian-move', label: '笛卡尔运动', icon: CornerDownRight, color: '#25d8ff' },
    { id: 'calibrate', label: '标零/故障清除', icon: Settings, color: '#ff9500', isWarning: true }
  ]

  // 急停处理
  const handleEmergencyStop = () => {
    setShowEmergencyDialog(true)
  }

  const confirmEmergencyStop = () => {
    setIsEmergencyStop(true)
    setIsServoEnabled(false)
    setShowEmergencyDialog(false)
  }

  // 伺服使能切换
  const toggleServo = () => {
    if (isEmergencyStop) return
    setIsServoEnabled(!isServoEnabled)
  }

  // 模式选择
  const handleModeSelect = (modeId: string) => {
    if (isEmergencyStop) return
    setSelectedMode(modeId)
    console.log('选择模式:', modeId)
  }

  // 获取当前时间
  const getCurrentDate = () => {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  }

  return (
    <View className="flex flex-col h-screen bg-neutral-900">
      {/* 顶部状态栏 */}
      <View className="bg-neutral-800 border-b border-neutral-700 px-4 py-3">
        <View className="flex items-center justify-between">
          {/* 左侧：急停和状态 */}
          <View className="flex items-center gap-4">
            <Button
              onClick={handleEmergencyStop}
              className={`px-4 py-2 rounded-lg font-bold text-sm ${
                isEmergencyStop
                  ? 'bg-red-600 animate-pulse'
                  : 'bg-red-500 hover:bg-red-600'
              }`}
            >
              <ShieldAlert size={16} color="#ffffff" />
              <Text className="block ml-1 text-white">急停</Text>
            </Button>
            <View className="flex flex-col">
              <Text className="block text-xs text-neutral-400">机械臂</Text>
              <Text className={`block text-lg font-bold ${isEmergencyStop ? 'text-red-500' : 'text-green-500'}`}>
                {isEmergencyStop ? '急停' : '待机'}
              </Text>
            </View>
          </View>

          {/* 右侧：连接状态 */}
          <View className="flex items-center gap-3">
            <View className="flex items-center gap-1">
              <Wifi size={16} color="#4cd964" />
              <Text className="block text-xs text-neutral-400">WiFi</Text>
            </View>
            <View className="flex items-center gap-1">
              <CircleAlert size={14} color="#eab308" />
              <Text className="block text-xs text-neutral-400">故障码 E000</Text>
            </View>
          </View>
        </View>

        {/* 臂选择切换 */}
        <View className="flex items-center justify-between mt-3">
          <View className="flex items-center gap-2">
            <Text className="block text-xs text-neutral-400">当前页面</Text>
            <Text className="block text-sm text-white font-medium">主菜单</Text>
          </View>
          <View className="flex bg-neutral-700 rounded-full p-1">
            <View
              onClick={() => setSelectedArm('left')}
              className={`px-4 py-1 rounded-full text-sm transition-all ${
                selectedArm === 'left'
                  ? 'bg-cyan-400 text-black font-bold'
                  : 'text-neutral-400'
              }`}
            >
              <Text className="block">左臂</Text>
            </View>
            <View
              onClick={() => setSelectedArm('right')}
              className={`px-4 py-1 rounded-full text-sm transition-all ${
                selectedArm === 'right'
                  ? 'bg-cyan-400 text-black font-bold'
                  : 'text-neutral-400'
              }`}
            >
              <Text className="block">右臂</Text>
            </View>
          </View>
        </View>

        {/* 日期和伺服使能 */}
        <View className="flex items-center justify-between mt-3">
          <Text className="block text-sm text-neutral-400">{getCurrentDate()}</Text>
          <Button
            onClick={toggleServo}
            disabled={isEmergencyStop}
            className={`px-4 py-2 rounded-lg font-bold text-sm ${
              isServoEnabled
                ? 'bg-green-500 hover:bg-green-600'
                : 'bg-neutral-600 hover:bg-neutral-700'
            } disabled:opacity-50`}
          >
            <Power size={16} color="#ffffff" />
            <Text className="block ml-1 text-white">{isServoEnabled ? '伺服关闭' : '伺服使能'}</Text>
          </Button>
        </View>
      </View>

      {/* 主内容区 */}
      <ScrollView scrollY className="flex-1">
        {/* 实时数据显示 */}
        <View className="p-4">
          <View className="flex items-center justify-between mb-2">
            <View className="flex items-center gap-2">
              <Text className="block text-cyan-400">┃</Text>
              <Text className="block text-sm text-neutral-300">实时显示（共 33 项）· {selectedArm === 'left' ? '左臂' : '右臂'}</Text>
            </View>
            <Text className="block text-xs text-neutral-500">10 ms</Text>
          </View>
        </View>

        {/* 坐标数据 */}
        <View className="px-4 pb-4">
          <View className="flex items-center gap-2 mb-3">
            <Text className="block text-cyan-400">┃</Text>
            <Text className="block text-sm text-neutral-300">六个自由度位姿 · 外力</Text>
          </View>
          <View className="grid grid-cols-3 gap-2 mb-4">
            {Object.entries(coordinates).map(([key, value]) => (
              <View key={key} className="bg-neutral-800 p-3 rounded-lg text-center">
                <Text className="block text-xs text-neutral-400 mb-1">{key.toUpperCase()}</Text>
                <Text className="block text-base font-medium text-white">{value.toFixed(2)}</Text>
              </View>
            ))}
          </View>
          <View className="grid grid-cols-3 gap-2">
            {Object.entries(forces).map(([key, value]) => (
              <View key={key} className="bg-neutral-800 p-3 rounded-lg text-center">
                <Text className="block text-xs text-neutral-400 mb-1">{key.toUpperCase()}</Text>
                <Text className="block text-base font-medium text-green-400">{value.toFixed(2)}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 关节数据表 */}
        <View className="px-4 pb-4">
          <View className="flex items-center gap-2 mb-3">
            <Text className="block text-cyan-400">┃</Text>
            <Text className="block text-sm text-neutral-300">七个关节：角度 · 扭矩 · 电流</Text>
          </View>
          <View className="bg-neutral-800 rounded-lg overflow-hidden">
            <View className="flex bg-neutral-700 py-3">
              <Text className="flex-1 text-center text-xs text-neutral-400">关节</Text>
              <Text className="flex-1 text-center text-xs text-neutral-400">角度</Text>
              <Text className="flex-1 text-center text-xs text-neutral-400">扭矩</Text>
              <Text className="flex-1 text-center text-xs text-neutral-400">电流</Text>
            </View>
            {joints.map((joint, index) => (
              <View key={joint.name} className={`flex py-3 ${index !== joints.length - 1 ? 'border-b border-neutral-700' : ''}`}>
                <Text className="flex-1 text-center text-sm font-medium">{joint.name}</Text>
                <Text className="flex-1 text-center text-sm text-white">{joint.angle.toFixed(1)}°</Text>
                <Text className="flex-1 text-center text-sm text-yellow-400">{joint.torque.toFixed(1)}</Text>
                <Text className="flex-1 text-center text-sm text-red-400">{joint.current.toFixed(1)}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 模式选择 */}
        <View className="px-4 pb-4">
          <View className="flex items-center justify-between mb-3">
            <Text className="block text-sm text-neutral-300">模式选择</Text>
            <Text className="block text-xs text-neutral-500">8 项</Text>
          </View>
          <View className="grid grid-cols-2 gap-3">
            {modes.map((mode) => {
              const IconComponent = mode.icon
              return (
                <View
                  key={mode.id}
                  onClick={() => handleModeSelect(mode.id)}
                  className={`bg-neutral-800 border rounded-xl p-5 flex flex-col items-center justify-center transition-all ${
                    selectedMode === mode.id
                      ? 'border-cyan-400 bg-neutral-700'
                      : mode.isWarning
                      ? 'border-orange-500'
                      : 'border-neutral-600 hover:border-neutral-500'
                  }`}
                >
                  <IconComponent size={32} color={mode.color} />
                  <Text className="block text-sm mt-2 text-white">{mode.label}</Text>
                </View>
              )
            })}
          </View>
        </View>

        {/* 底部留白 */}
        <View className="h-20" />
      </ScrollView>

      {/* 底部状态栏 */}
      <View className="bg-neutral-800 border-t border-neutral-700 px-4 py-3 pb-8">
        <View className="flex items-center justify-between">
          <View className="flex items-center gap-3">
            <Button
              className="bg-neutral-700 hover:bg-neutral-600 px-3 py-2 rounded-lg"
            >
              <Menu size={16} color="#ffffff" />
              <Text className="block ml-1 text-sm text-white">主菜单</Text>
            </Button>
            <View className="flex items-center gap-2">
              <View className="flex items-center gap-1">
                <Monitor size={14} color="#4ade80" />
                <Text className="block text-xs text-neutral-400">就绪</Text>
              </View>
              <View className="flex items-center gap-1">
                <Cpu size={14} color="#9ca3af" />
                <Text className="block text-xs text-neutral-400">CPU 12%</Text>
              </View>
              <View className="flex items-center gap-1">
                <MemoryStick size={14} color="#9ca3af" />
                <Text className="block text-xs text-neutral-400">内存 440MB</Text>
              </View>
            </View>
          </View>
          <View className="flex gap-2">
            <Button
              onClick={() => setSelectedControl('manual')}
              className={`px-4 py-2 rounded-lg text-sm ${
                selectedControl === 'manual'
                  ? 'bg-blue-500'
                  : 'bg-neutral-700 hover:bg-neutral-600'
              }`}
            >
              <Text className="block text-white">手动</Text>
            </Button>
            <Button
              onClick={() => setSelectedControl('engineer')}
              className={`px-4 py-2 rounded-lg text-sm ${
                selectedControl === 'engineer'
                  ? 'bg-blue-500'
                  : 'bg-neutral-700 hover:bg-neutral-600'
              }`}
            >
              <Text className="block text-white">工程师</Text>
            </Button>
          </View>
        </View>
      </View>

      {/* 急停确认弹窗 */}
      {showEmergencyDialog && (
        <View className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <View className="bg-neutral-800 rounded-2xl p-6 mx-4 w-72">
            <View className="flex items-center justify-center mb-4">
              <CircleAlert size={48} color="#ef4444" />
            </View>
            <Text className="block text-xl font-bold text-center text-white mb-2">紧急停止</Text>
            <Text className="block text-sm text-neutral-400 text-center mb-6">
              确定要触发急停吗？{'\n'}这将立即停止所有机械臂运动。
            </Text>
            <View className="flex gap-3">
              <Button
                onClick={() => setShowEmergencyDialog(false)}
                className="flex-1 bg-neutral-600 hover:bg-neutral-700 py-3 rounded-lg"
              >
                <Text className="block text-white">取消</Text>
              </Button>
              <Button
                onClick={confirmEmergencyStop}
                className="flex-1 bg-red-500 hover:bg-red-600 py-3 rounded-lg"
              >
                <Text className="block text-white">确认急停</Text>
              </Button>
            </View>
          </View>
        </View>
      )}
    </View>
  )
}

## 1. 架构设计

```mermaid
flowchart TB
    subgraph 前端层
        A["React 应用"] --> B["@react-three/fiber 3D渲染"]
        A --> C["@react-three/drei 辅助工具"]
        A --> D["@react-three/postprocessing 后处理"]
        A --> E["Zustand 状态管理"]
    end
    subgraph 3D场景层
        B --> F["博物馆大厅环境"]
        B --> G["四大时代展区"]
        B --> H["展品模型系统"]
        B --> I["灯光与氛围系统"]
    end
    subgraph 交互层
        E --> J["展品点击检测"]
        E --> K["时光卡片状态"]
        J --> K
    end
```

## 2. 技术说明

- 前端框架：React@18 + TypeScript + Vite
- 3D渲染：three + @react-three/fiber + @react-three/drei + @react-three/postprocessing
- 样式方案：Tailwind CSS 3
- 状态管理：Zustand
- 初始化工具：vite-init (react-ts 模板)
- 后端：无（纯前端项目，展品数据内置于代码中）
- 端口：5678

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 博物馆主页（全屏3D展厅 + 浮动UI） |

## 4. 数据模型

### 4.1 展品数据结构

```typescript
interface Exhibit {
  id: string
  name: string
  era: string
  eraLabel: string
  description: string
  position: [number, number, number]
  color: string
  glowColor: string
}
```

### 4.2 展品数据定义

| 展区 | 展品名称 | 几何体描述 | 颜色 | 发光色 | 历史描述 |
|------|----------|------------|------|--------|----------|
| 远古足迹 | 石器手斧 | 锥形+球体组合 | #C4713B | #FF8C42 | 约公元前250万年，早期人类打制石器，标志着工具使用的开端 |
| 远古足迹 | 岩洞壁画 | 扁平方块+凸起纹路 | #8B4513 | #D2691E | 约公元前4万年，先民在洞穴中描绘狩猎与仪式场景 |
| 古典荣光 | 希腊柱式 | 圆柱+涡卷顶饰 | #F5F0E8 | #FFD700 | 公元前5世纪，多立克柱式体现了古希腊建筑的力与美 |
| 古典荣光 | 罗马拱门 | 弧形拱门结构 | #DEB887 | #DAA520 | 公元前3世纪，罗马拱门技术革新推动了大型公共建筑的发展 |
| 工业变革 | 蒸汽齿轮 | 嵌套齿轮组 | #4A7C6F | #7CFC00 | 1769年瓦特改良蒸汽机，齿轮传动改变了整个工业面貌 |
| 工业变革 | 铁轨枕木 | 长条轨道+枕木结构 | #696969 | #00CED1 | 1825年世界第一条公共铁路通车，铁路连接了新世界 |
| 未来幻境 | 量子芯片 | 立方体+线框叠加 | #6A5ACD | #00BFFF | 量子计算突破经典计算极限，开启算力新纪元 |
| 未来幻境 | 星际飞船 | 流线型锥体+翼展 | #4682B4 | #00FFFF | 深空探索载具概念设计，承载人类星际远航之梦 |

## 5. 组件架构

```mermaid
flowchart TB
    App --> MuseumScene["MuseumScene 博物馆3D场景"]
    App --> TimeCardOverlay["TimeCardOverlay 时光卡片覆盖层"]
    App --> HintPanel["HintPanel 操作提示"]

    MuseumScene --> Hall["Hall 大厅环境"]
    MuseumScene --> ExhibitionZone["ExhibitionZone 展区"]
    MuseumScene --> ExhibitItem["ExhibitItem 展品"]
    MuseumScene --> Lighting["Lighting 灯光系统"]

    ExhibitionZone --> Zone1["远古足迹"]
    ExhibitionZone --> Zone2["古典荣光"]
    ExhibitionZone --> Zone3["工业变革"]
    ExhibitionZone --> Zone4["未来幻境"]

    Hall --> Floor["地面"]
    Hall --> Walls["墙壁"]
    Hall --> Pillars["立柱"]
```

## 6. 核心组件说明

| 组件 | 职责 |
|------|------|
| MuseumScene | 3D场景根组件，管理相机、控制器、雾效 |
| Hall | 博物馆大厅建筑元素（地面、墙壁、立柱） |
| ExhibitionZone | 单个展区容器，包含地面标识、展台、展品 |
| ExhibitItem | 单个展品，几何体组合+悬浮动画+点击交互 |
| Pedestal | 悬浮展台，带自发光边缘效果 |
| Lighting | 全局灯光配置（环境光+方向光+聚光灯） |
| TimeCardOverlay | HTML覆盖层，时光卡片弹窗 |
| HintPanel | 左下角操作提示面板 |
| useMuseumStore | Zustand状态（选中展品、卡片开关） |

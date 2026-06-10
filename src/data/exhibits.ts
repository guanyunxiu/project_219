export interface Exhibit {
  id: string
  name: string
  era: string
  description: string
  color: string
  position: [number, number, number]
  glowColor: string
}

export interface EraZone {
  id: string
  label: string
  position: [number, number, number]
  color: string
  groundColor: string
  spotColor: string
}

export const eraZones: EraZone[] = [
  {
    id: 'ancient',
    label: '远古足迹',
    position: [0, 0, -12],
    color: '#C4713B',
    groundColor: '#3D2B1F',
    spotColor: '#FF8C42',
  },
  {
    id: 'classical',
    label: '古典荣光',
    position: [12, 0, 0],
    color: '#F5F0E8',
    groundColor: '#2C2518',
    spotColor: '#FFD700',
  },
  {
    id: 'industrial',
    label: '工业变革',
    position: [0, 0, 12],
    color: '#4A7C6F',
    groundColor: '#1A2420',
    spotColor: '#7CFC00',
  },
  {
    id: 'future',
    label: '未来幻境',
    position: [-12, 0, 0],
    color: '#6A5ACD',
    groundColor: '#14142A',
    spotColor: '#00BFFF',
  },
]

export const exhibits: Exhibit[] = [
  {
    id: 'stone-axe',
    name: '石器手斧',
    era: 'ancient',
    description: '约公元前250万年，早期人类打制石器，标志着工具使用的开端',
    color: '#C4713B',
    position: [-3, 0, 0],
    glowColor: '#FF8C42',
  },
  {
    id: 'cave-painting',
    name: '岩洞壁画',
    era: 'ancient',
    description: '约公元前4万年，先民在洞穴中描绘狩猎与仪式场景',
    color: '#8B4513',
    position: [3, 0, 0],
    glowColor: '#D2691E',
  },
  {
    id: 'greek-column',
    name: '希腊柱式',
    era: 'classical',
    description: '公元前5世纪，多立克柱式体现了古希腊建筑的力与美',
    color: '#F5F0E8',
    position: [0, 0, -3],
    glowColor: '#FFD700',
  },
  {
    id: 'roman-arch',
    name: '罗马拱门',
    era: 'classical',
    description: '公元前3世纪，罗马拱门技术革新推动了大型公共建筑的发展',
    color: '#DEB887',
    position: [0, 0, 3],
    glowColor: '#DAA520',
  },
  {
    id: 'steam-gear',
    name: '蒸汽齿轮',
    era: 'industrial',
    description: '1769年瓦特改良蒸汽机，齿轮传动改变了整个工业面貌',
    color: '#4A7C6F',
    position: [-3, 0, 0],
    glowColor: '#7CFC00',
  },
  {
    id: 'iron-rail',
    name: '铁轨枕木',
    era: 'industrial',
    description: '1825年世界第一条公共铁路通车，铁路连接了新世界',
    color: '#696969',
    position: [3, 0, 0],
    glowColor: '#00CED1',
  },
  {
    id: 'quantum-chip',
    name: '量子芯片',
    era: 'future',
    description: '量子计算突破经典计算极限，开启算力新纪元',
    color: '#6A5ACD',
    position: [0, 0, -3],
    glowColor: '#00BFFF',
  },
  {
    id: 'starship',
    name: '星际飞船',
    era: 'future',
    description: '深空探索载具概念设计，承载人类星际远航之梦',
    color: '#4682B4',
    position: [0, 0, 3],
    glowColor: '#00FFFF',
  },
]

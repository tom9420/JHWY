(function(root){const config={
 "version": "1.125.73676",
 "source": "wapp__excel-10ccda7a + wapp__excel-5fb6fabb",
 "currencyLabel": "元宝",
 "categories": [
  {
   "id": 1,
   "label": "每日热卖",
   "labelVerified": true
  },
  {
   "id": 2,
   "label": "消 耗",
   "labelVerified": true
  },
  {
   "id": 3,
   "label": "材 料",
   "labelVerified": true
  },
  {
   "id": 4,
   "label": "其 他",
   "labelVerified": true
  },
  {
   "id": 6,
   "label": "服 装",
   "labelVerified": true
  },
  {
   "id": 7,
   "label": "伙 伴",
   "labelVerified": true
  },
  {
   "id": 5,
   "label": "积 分",
   "labelVerified": true
  }
 ],
 "goods": [
  {
   "id": 1,
   "category": 1,
   "name": "名俊礼盒",
   "price": 160,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "礼盒内有1000文钱，洗髓丹×5，顺脉丹×5，神行符×10。",
   "iconPath": "assets/jianghu/mall/9001.png",
   "rewards": [
    {
     "item": 3001,
     "quantity": 1000,
     "definition": {
      "name": "碎银",
      "originalId": 3001,
      "category": "杂项",
      "rewardItem": true,
      "desc": "银两是江湖中通用的货币，每千文铜钱可兑换成一两白银。",
      "iconPath": "assets/jianghu/mall/3001.png"
     }
    },
    {
     "item": 2601,
     "quantity": 5,
     "definition": {
      "name": "洗髓丹",
      "originalId": 2601,
      "category": "杂项",
      "rewardItem": true,
      "desc": "洗髓丹是一种名贵的丹药，据说可洗髓伐脉，改变服用之人的资质和天赋，对于习武之人非常有用处。",
      "iconPath": "assets/jianghu/mall/2601.png"
     }
    },
    {
     "item": 2602,
     "quantity": 5,
     "definition": {
      "name": "顺脉丹",
      "originalId": 2602,
      "category": "杂项",
      "rewardItem": true,
      "desc": "顺脉丹是一种专门用来贯通经脉的丹药。在打通经脉最后一个穴位的同时，服用此丹药就可以贯通经脉。",
      "iconPath": "assets/jianghu/mall/2602.png"
     }
    },
    {
     "item": 3719,
     "quantity": 10,
     "definition": {
      "name": "神行符",
      "originalId": 3719,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一张皱巴巴的符咒，似乎拥有神秘的力量，使用之后可瞬间回到落脚点。\n\n当前落脚点：#a10000#sta_GetPStr('ChongShengDian')",
      "iconPath": "assets/jianghu/mall/3719.png"
     }
    }
   ],
   "raw": {
    "name": "名俊礼盒",
    "class": 1,
    "id": 1,
    "icon": 9001,
    "price": 160,
    "desc": "礼盒内有1000文钱，洗髓丹×5，顺脉丹×5，神行符×10。",
    "include": {
     "1": {
      "1": 3001,
      "2": 1000
     },
     "2": {
      "1": 2601,
      "2": 5
     },
     "3": {
      "1": 2602,
      "2": 5
     },
     "4": {
      "1": 3719,
      "2": 10
     }
    }
   },
   "item": 3001,
   "quantity": 1000,
   "definition": {
    "name": "碎银",
    "originalId": 3001,
    "category": "杂项",
    "rewardItem": true,
    "desc": "银两是江湖中通用的货币，每千文铜钱可兑换成一两白银。",
    "iconPath": "assets/jianghu/mall/3001.png"
   }
  },
  {
   "id": 2,
   "category": 1,
   "name": "淬炼礼盒",
   "price": 80,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "礼盒内有白、绿、蓝、紫四种淬炼石各10个。",
   "iconPath": "assets/jianghu/mall/9002.png",
   "rewards": [
    {
     "item": 3027,
     "quantity": 10,
     "definition": {
      "name": "白炼石",
      "originalId": 3027,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一块白色的淬炼石，是从白色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。",
      "iconPath": "assets/jianghu/mall/3027.png"
     }
    },
    {
     "item": 3028,
     "quantity": 10,
     "definition": {
      "name": "绿炼石",
      "originalId": 3028,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一块绿色的淬炼石，是从绿色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。",
      "iconPath": "assets/jianghu/mall/3028.png"
     }
    },
    {
     "item": 3029,
     "quantity": 10,
     "definition": {
      "name": "蓝炼石",
      "originalId": 3029,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一块蓝色的淬炼石，是从蓝色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。",
      "iconPath": "assets/jianghu/mall/3029.png"
     }
    },
    {
     "item": 3030,
     "quantity": 10,
     "definition": {
      "name": "紫炼石",
      "originalId": 3030,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一块紫色的淬炼石，是从紫色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。",
      "iconPath": "assets/jianghu/mall/3030.png"
     }
    }
   ],
   "raw": {
    "name": "淬炼礼盒",
    "class": 1,
    "id": 2,
    "icon": 9002,
    "price": 80,
    "desc": "礼盒内有白、绿、蓝、紫四种淬炼石各10个。",
    "include": {
     "1": {
      "1": 3027,
      "2": 10
     },
     "2": {
      "1": 3028,
      "2": 10
     },
     "3": {
      "1": 3029,
      "2": 10
     },
     "4": {
      "1": 3030,
      "2": 10
     }
    }
   },
   "item": 3027,
   "quantity": 10,
   "definition": {
    "name": "白炼石",
    "originalId": 3027,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一块白色的淬炼石，是从白色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。",
    "iconPath": "assets/jianghu/mall/3027.png"
   }
  },
  {
   "id": 3,
   "category": 1,
   "name": "资质礼盒",
   "price": 70,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "礼盒内有元阳丹、碎虚丹、坎离丹、紫华丹各1颗。",
   "iconPath": "assets/jianghu/mall/9003.png",
   "rewards": [
    {
     "item": 2603,
     "quantity": 1,
     "definition": {
      "name": "紫华丹",
      "originalId": 2603,
      "category": "杂项",
      "rewardItem": true,
      "desc": "紫华丹可提升内息，增强内功。服用后可提升50点#a10000#内息资质#。",
      "iconPath": "assets/jianghu/mall/2603.png"
     }
    },
    {
     "item": 2604,
     "quantity": 1,
     "definition": {
      "name": "碎虚丹",
      "originalId": 2604,
      "category": "杂项",
      "rewardItem": true,
      "desc": "碎虚丹是《道书》上记载的一种奇特的丹药，据说可让人感觉身轻如燕，脚下生风。服用后可提升50点#a10000#身法资质#。",
      "iconPath": "assets/jianghu/mall/2604.png"
     }
    },
    {
     "item": 2605,
     "quantity": 1,
     "definition": {
      "name": "元阳丹",
      "originalId": 2605,
      "category": "杂项",
      "rewardItem": true,
      "desc": "元阳丹据说是由三昧真火炼制而成，拿在手中有种隐隐发烫的感觉。服用后可提升50点#a10000#臂力资质#。",
      "iconPath": "assets/jianghu/mall/2605.png"
     }
    },
    {
     "item": 2606,
     "quantity": 1,
     "definition": {
      "name": "坎离丹",
      "originalId": 2606,
      "category": "杂项",
      "rewardItem": true,
      "desc": "坎离丹据说是古代炼气士所炼，据说可调和体内阴阳，脱胎换骨。服用后可提升50点#a10000#根骨资质#。",
      "iconPath": "assets/jianghu/mall/2606.png"
     }
    }
   ],
   "raw": {
    "name": "资质礼盒",
    "class": 1,
    "id": 3,
    "icon": 9003,
    "price": 70,
    "desc": "礼盒内有元阳丹、碎虚丹、坎离丹、紫华丹各1颗。",
    "include": {
     "1": {
      "1": 2603,
      "2": 1
     },
     "2": {
      "1": 2604,
      "2": 1
     },
     "3": {
      "1": 2605,
      "2": 1
     },
     "4": {
      "1": 2606,
      "2": 1
     }
    }
   },
   "item": 2603,
   "quantity": 1,
   "definition": {
    "name": "紫华丹",
    "originalId": 2603,
    "category": "杂项",
    "rewardItem": true,
    "desc": "紫华丹可提升内息，增强内功。服用后可提升50点#a10000#内息资质#。",
    "iconPath": "assets/jianghu/mall/2603.png"
   }
  },
  {
   "id": 4,
   "category": 1,
   "name": "功德铁券",
   "price": 100,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "将功德铁券交给所在门派的掌门便可获得1000点门派贡献。",
   "iconPath": "assets/jianghu/mall/3738.png",
   "rewards": [
    {
     "item": 3738,
     "quantity": 1,
     "definition": {
      "name": "功德铁券",
      "originalId": 3738,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一张功德铁券，交给所在门派的掌门便可获得1000点门派贡献。",
      "iconPath": "assets/jianghu/mall/3738.png"
     }
    }
   ],
   "raw": {
    "name": "功德铁券",
    "class": 1,
    "id": 4,
    "icon": 3738,
    "price": 100,
    "desc": "将功德铁券交给所在门派的掌门便可获得1000点门派贡献。",
    "include": {
     "1": 3738,
     "2": 1
    }
   },
   "item": 3738,
   "quantity": 1,
   "definition": {
    "name": "功德铁券",
    "originalId": 3738,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一张功德铁券，交给所在门派的掌门便可获得1000点门派贡献。",
    "iconPath": "assets/jianghu/mall/3738.png"
   }
  },
  {
   "id": 20,
   "category": 2,
   "name": "元阳丹",
   "price": 20,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "服用元阳丹后可提升50点臂力资质。",
   "iconPath": "assets/jianghu/mall/2605.png",
   "rewards": [
    {
     "item": 2605,
     "quantity": 1,
     "definition": {
      "name": "元阳丹",
      "originalId": 2605,
      "category": "杂项",
      "rewardItem": true,
      "desc": "元阳丹据说是由三昧真火炼制而成，拿在手中有种隐隐发烫的感觉。服用后可提升50点#a10000#臂力资质#。",
      "iconPath": "assets/jianghu/mall/2605.png"
     }
    }
   ],
   "raw": {
    "name": "元阳丹",
    "class": 2,
    "id": 20,
    "icon": 2605,
    "price": 20,
    "desc": "服用元阳丹后可提升50点臂力资质。",
    "include": {
     "1": 2605,
     "2": 1
    }
   },
   "item": 2605,
   "quantity": 1,
   "definition": {
    "name": "元阳丹",
    "originalId": 2605,
    "category": "杂项",
    "rewardItem": true,
    "desc": "元阳丹据说是由三昧真火炼制而成，拿在手中有种隐隐发烫的感觉。服用后可提升50点#a10000#臂力资质#。",
    "iconPath": "assets/jianghu/mall/2605.png"
   }
  },
  {
   "id": 21,
   "category": 2,
   "name": "碎虚丹",
   "price": 20,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "服用碎虚丹后可提升50点身法资质。",
   "iconPath": "assets/jianghu/mall/2604.png",
   "rewards": [
    {
     "item": 2604,
     "quantity": 1,
     "definition": {
      "name": "碎虚丹",
      "originalId": 2604,
      "category": "杂项",
      "rewardItem": true,
      "desc": "碎虚丹是《道书》上记载的一种奇特的丹药，据说可让人感觉身轻如燕，脚下生风。服用后可提升50点#a10000#身法资质#。",
      "iconPath": "assets/jianghu/mall/2604.png"
     }
    }
   ],
   "raw": {
    "name": "碎虚丹",
    "class": 2,
    "id": 21,
    "icon": 2604,
    "price": 20,
    "desc": "服用碎虚丹后可提升50点身法资质。",
    "include": {
     "1": 2604,
     "2": 1
    }
   },
   "item": 2604,
   "quantity": 1,
   "definition": {
    "name": "碎虚丹",
    "originalId": 2604,
    "category": "杂项",
    "rewardItem": true,
    "desc": "碎虚丹是《道书》上记载的一种奇特的丹药，据说可让人感觉身轻如燕，脚下生风。服用后可提升50点#a10000#身法资质#。",
    "iconPath": "assets/jianghu/mall/2604.png"
   }
  },
  {
   "id": 22,
   "category": 2,
   "name": "坎离丹",
   "price": 20,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "服用坎离丹后可提升50点根骨资质。",
   "iconPath": "assets/jianghu/mall/2606.png",
   "rewards": [
    {
     "item": 2606,
     "quantity": 1,
     "definition": {
      "name": "坎离丹",
      "originalId": 2606,
      "category": "杂项",
      "rewardItem": true,
      "desc": "坎离丹据说是古代炼气士所炼，据说可调和体内阴阳，脱胎换骨。服用后可提升50点#a10000#根骨资质#。",
      "iconPath": "assets/jianghu/mall/2606.png"
     }
    }
   ],
   "raw": {
    "name": "坎离丹",
    "class": 2,
    "id": 22,
    "icon": 2606,
    "price": 20,
    "desc": "服用坎离丹后可提升50点根骨资质。",
    "include": {
     "1": 2606,
     "2": 1
    }
   },
   "item": 2606,
   "quantity": 1,
   "definition": {
    "name": "坎离丹",
    "originalId": 2606,
    "category": "杂项",
    "rewardItem": true,
    "desc": "坎离丹据说是古代炼气士所炼，据说可调和体内阴阳，脱胎换骨。服用后可提升50点#a10000#根骨资质#。",
    "iconPath": "assets/jianghu/mall/2606.png"
   }
  },
  {
   "id": 23,
   "category": 2,
   "name": "紫华丹",
   "price": 20,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "服用紫华丹后可提升50点内息资质。",
   "iconPath": "assets/jianghu/mall/2603.png",
   "rewards": [
    {
     "item": 2603,
     "quantity": 1,
     "definition": {
      "name": "紫华丹",
      "originalId": 2603,
      "category": "杂项",
      "rewardItem": true,
      "desc": "紫华丹可提升内息，增强内功。服用后可提升50点#a10000#内息资质#。",
      "iconPath": "assets/jianghu/mall/2603.png"
     }
    }
   ],
   "raw": {
    "name": "紫华丹",
    "class": 2,
    "id": 23,
    "icon": 2603,
    "price": 20,
    "desc": "服用紫华丹后可提升50点内息资质。",
    "include": {
     "1": 2603,
     "2": 1
    }
   },
   "item": 2603,
   "quantity": 1,
   "definition": {
    "name": "紫华丹",
    "originalId": 2603,
    "category": "杂项",
    "rewardItem": true,
    "desc": "紫华丹可提升内息，增强内功。服用后可提升50点#a10000#内息资质#。",
    "iconPath": "assets/jianghu/mall/2603.png"
   }
  },
  {
   "id": 24,
   "category": 2,
   "name": "洗髓丹",
   "price": 15,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "洗髓丹可改变服用之人的资质和天赋。",
   "iconPath": "assets/jianghu/mall/2601.png",
   "rewards": [
    {
     "item": 2601,
     "quantity": 1,
     "definition": {
      "name": "洗髓丹",
      "originalId": 2601,
      "category": "杂项",
      "rewardItem": true,
      "desc": "洗髓丹是一种名贵的丹药，据说可洗髓伐脉，改变服用之人的资质和天赋，对于习武之人非常有用处。",
      "iconPath": "assets/jianghu/mall/2601.png"
     }
    }
   ],
   "raw": {
    "name": "洗髓丹",
    "class": 2,
    "id": 24,
    "icon": 2601,
    "price": 15,
    "desc": "洗髓丹可改变服用之人的资质和天赋。",
    "include": {
     "1": 2601,
     "2": 1
    }
   },
   "item": 2601,
   "quantity": 1,
   "definition": {
    "name": "洗髓丹",
    "originalId": 2601,
    "category": "杂项",
    "rewardItem": true,
    "desc": "洗髓丹是一种名贵的丹药，据说可洗髓伐脉，改变服用之人的资质和天赋，对于习武之人非常有用处。",
    "iconPath": "assets/jianghu/mall/2601.png"
   }
  },
  {
   "id": 25,
   "category": 2,
   "name": "顺脉丹",
   "price": 20,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "顺脉丹是一种专门用来打通经脉最后一道卡口的丹药。",
   "iconPath": "assets/jianghu/mall/2602.png",
   "rewards": [
    {
     "item": 2602,
     "quantity": 1,
     "definition": {
      "name": "顺脉丹",
      "originalId": 2602,
      "category": "杂项",
      "rewardItem": true,
      "desc": "顺脉丹是一种专门用来贯通经脉的丹药。在打通经脉最后一个穴位的同时，服用此丹药就可以贯通经脉。",
      "iconPath": "assets/jianghu/mall/2602.png"
     }
    }
   ],
   "raw": {
    "name": "顺脉丹",
    "class": 2,
    "id": 25,
    "icon": 2602,
    "price": 20,
    "desc": "顺脉丹是一种专门用来打通经脉最后一道卡口的丹药。",
    "include": {
     "1": 2602,
     "2": 1
    }
   },
   "item": 2602,
   "quantity": 1,
   "definition": {
    "name": "顺脉丹",
    "originalId": 2602,
    "category": "杂项",
    "rewardItem": true,
    "desc": "顺脉丹是一种专门用来贯通经脉的丹药。在打通经脉最后一个穴位的同时，服用此丹药就可以贯通经脉。",
    "iconPath": "assets/jianghu/mall/2602.png"
   }
  },
  {
   "id": 26,
   "category": 2,
   "name": "碧灵丹",
   "price": 12,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "碧灵丹服用后可缩短15分钟的突破时间。",
   "iconPath": "assets/jianghu/mall/2607.png",
   "rewards": [
    {
     "item": 2607,
     "quantity": 1,
     "definition": {
      "name": "碧灵丹",
      "originalId": 2607,
      "category": "杂项",
      "rewardItem": true,
      "desc": "碧灵丹是一种通过暂时拓宽经脉来加快武功突破速度的丹药，服用后可缩短#a10000#15分钟#的突破时间。",
      "iconPath": "assets/jianghu/mall/2607.png"
     }
    }
   ],
   "raw": {
    "name": "碧灵丹",
    "class": 2,
    "id": 26,
    "icon": 2607,
    "price": 12,
    "desc": "碧灵丹服用后可缩短15分钟的突破时间。",
    "include": {
     "1": 2607,
     "2": 1
    }
   },
   "item": 2607,
   "quantity": 1,
   "definition": {
    "name": "碧灵丹",
    "originalId": 2607,
    "category": "杂项",
    "rewardItem": true,
    "desc": "碧灵丹是一种通过暂时拓宽经脉来加快武功突破速度的丹药，服用后可缩短#a10000#15分钟#的突破时间。",
    "iconPath": "assets/jianghu/mall/2607.png"
   }
  },
  {
   "id": 27,
   "category": 2,
   "name": "六合丹",
   "price": 20,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "六合丹服用后可缩短30分钟的突破时间。",
   "iconPath": "assets/jianghu/mall/2608.png",
   "rewards": [
    {
     "item": 2608,
     "quantity": 1,
     "definition": {
      "name": "六合丹",
      "originalId": 2608,
      "category": "杂项",
      "rewardItem": true,
      "desc": "六合丹是六合门的独门秘药，由几种珍贵名药炼制而成，服用后可缩短#a10000#30分钟#的突破时间。",
      "iconPath": "assets/jianghu/mall/2608.png"
     }
    }
   ],
   "raw": {
    "name": "六合丹",
    "class": 2,
    "id": 27,
    "icon": 2608,
    "price": 20,
    "desc": "六合丹服用后可缩短30分钟的突破时间。",
    "include": {
     "1": 2608,
     "2": 1
    }
   },
   "item": 2608,
   "quantity": 1,
   "definition": {
    "name": "六合丹",
    "originalId": 2608,
    "category": "杂项",
    "rewardItem": true,
    "desc": "六合丹是六合门的独门秘药，由几种珍贵名药炼制而成，服用后可缩短#a10000#30分钟#的突破时间。",
    "iconPath": "assets/jianghu/mall/2608.png"
   }
  },
  {
   "id": 28,
   "category": 2,
   "name": "忘尘丹",
   "price": 36,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "忘尘丹服用后可缩短1小时的突破时间。",
   "iconPath": "assets/jianghu/mall/2609.png",
   "rewards": [
    {
     "item": 2609,
     "quantity": 1,
     "definition": {
      "name": "忘尘丹",
      "originalId": 2609,
      "category": "杂项",
      "rewardItem": true,
      "desc": "忘尘丹可让修炼之人去除杂念，服用后可缩短#a10000#1小时#的突破时间。",
      "iconPath": "assets/jianghu/mall/2609.png"
     }
    }
   ],
   "raw": {
    "name": "忘尘丹",
    "class": 2,
    "id": 28,
    "icon": 2609,
    "price": 36,
    "desc": "忘尘丹服用后可缩短1小时的突破时间。",
    "include": {
     "1": 2609,
     "2": 1
    }
   },
   "item": 2609,
   "quantity": 1,
   "definition": {
    "name": "忘尘丹",
    "originalId": 2609,
    "category": "杂项",
    "rewardItem": true,
    "desc": "忘尘丹可让修炼之人去除杂念，服用后可缩短#a10000#1小时#的突破时间。",
    "iconPath": "assets/jianghu/mall/2609.png"
   }
  },
  {
   "id": 29,
   "category": 2,
   "name": "清虚丹",
   "price": 160,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "清虚丹服用后可缩短6小时的突破时间。",
   "iconPath": "assets/jianghu/mall/2610.png",
   "rewards": [
    {
     "item": 2610,
     "quantity": 1,
     "definition": {
      "name": "清虚丹",
      "originalId": 2610,
      "category": "杂项",
      "rewardItem": true,
      "desc": "清虚丹是修炼圣品，由药王谷孙思邈所传，江湖上千金难求。服用后可缩短#a10000#6小时#的突破时间。",
      "iconPath": "assets/jianghu/mall/2610.png"
     }
    }
   ],
   "raw": {
    "name": "清虚丹",
    "class": 2,
    "id": 29,
    "icon": 2610,
    "price": 160,
    "desc": "清虚丹服用后可缩短6小时的突破时间。",
    "include": {
     "1": 2610,
     "2": 1
    }
   },
   "item": 2610,
   "quantity": 1,
   "definition": {
    "name": "清虚丹",
    "originalId": 2610,
    "category": "杂项",
    "rewardItem": true,
    "desc": "清虚丹是修炼圣品，由药王谷孙思邈所传，江湖上千金难求。服用后可缩短#a10000#6小时#的突破时间。",
    "iconPath": "assets/jianghu/mall/2610.png"
   }
  },
  {
   "id": 30,
   "category": 2,
   "name": "大经验丹",
   "price": 35,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "服用后可增加80000点经验。\n#a10000#（仅限伙伴服用）",
   "iconPath": "assets/jianghu/mall/2627.png",
   "rewards": [
    {
     "item": 2627,
     "quantity": 1,
     "definition": {
      "name": "大经验丹",
      "originalId": 2627,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一种神奇的丹药，服用后竟可以增加80000点经验（主角无法使用）",
      "iconPath": "assets/jianghu/mall/2627.png"
     }
    }
   ],
   "raw": {
    "name": "大经验丹",
    "class": 2,
    "id": 30,
    "icon": 2627,
    "price": 35,
    "desc": "服用后可增加80000点经验。\n#a10000#（仅限伙伴服用）",
    "include": {
     "1": 2627,
     "2": 1
    }
   },
   "item": 2627,
   "quantity": 1,
   "definition": {
    "name": "大经验丹",
    "originalId": 2627,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一种神奇的丹药，服用后竟可以增加80000点经验（主角无法使用）",
    "iconPath": "assets/jianghu/mall/2627.png"
   }
  },
  {
   "id": 31,
   "category": 2,
   "name": "九转回魂丹",
   "price": 5,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "九转回魂丹可以恢复100%的伤势。",
   "iconPath": "assets/jianghu/mall/2616.png",
   "rewards": [
    {
     "item": 2616,
     "quantity": 1,
     "definition": {
      "name": "九转回魂丹",
      "originalId": 2616,
      "category": "杂项",
      "rewardItem": true,
      "desc": "依照上古流传下来的丹方而炼制，有着起死回生的功效。不管受了多重的伤，也会立刻恢复如初。",
      "iconPath": "assets/jianghu/mall/2616.png"
     }
    }
   ],
   "raw": {
    "name": "九转回魂丹",
    "class": 2,
    "id": 31,
    "icon": 2616,
    "price": 5,
    "desc": "九转回魂丹可以恢复100%的伤势。",
    "include": {
     "1": 2616,
     "2": 1
    }
   },
   "item": 2616,
   "quantity": 1,
   "definition": {
    "name": "九转回魂丹",
    "originalId": 2616,
    "category": "杂项",
    "rewardItem": true,
    "desc": "依照上古流传下来的丹方而炼制，有着起死回生的功效。不管受了多重的伤，也会立刻恢复如初。",
    "iconPath": "assets/jianghu/mall/2616.png"
   }
  },
  {
   "id": 32,
   "category": 2,
   "name": "逆元丹",
   "price": 50,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "逆元丹可在保持经脉贯通的前提下，逆转经脉的通脉效果。",
   "iconPath": "assets/jianghu/mall/2654.png",
   "rewards": [
    {
     "item": 2654,
     "quantity": 1,
     "definition": {
      "name": "逆元丹",
      "originalId": 2654,
      "category": "杂项",
      "rewardItem": true,
      "desc": "逆元丹可逆转经脉中真气的运行方向，使其反向而行。服用后可在保持经脉贯通的前提下，逆转经脉的通脉效果。",
      "iconPath": "assets/jianghu/mall/2654.png"
     }
    }
   ],
   "raw": {
    "name": "逆元丹",
    "class": 2,
    "id": 32,
    "icon": 2654,
    "price": 50,
    "desc": "逆元丹可在保持经脉贯通的前提下，逆转经脉的通脉效果。",
    "include": {
     "1": 2654,
     "2": 1
    }
   },
   "item": 2654,
   "quantity": 1,
   "definition": {
    "name": "逆元丹",
    "originalId": 2654,
    "category": "杂项",
    "rewardItem": true,
    "desc": "逆元丹可逆转经脉中真气的运行方向，使其反向而行。服用后可在保持经脉贯通的前提下，逆转经脉的通脉效果。",
    "iconPath": "assets/jianghu/mall/2654.png"
   }
  },
  {
   "id": 33,
   "category": 2,
   "name": "易容丹",
   "price": 200,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "一种可以用来改变自己容貌的丹药。",
   "iconPath": "assets/jianghu/mall/2653.png",
   "rewards": [
    {
     "item": 2653,
     "quantity": 1,
     "definition": {
      "name": "易容丹",
      "originalId": 2653,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一种非常神奇的丹药，服用后脸部肌肉会变得非常有塑造性，在药效期间只用双手便可改变自身的面貌。",
      "iconPath": "assets/jianghu/mall/2653.png"
     }
    }
   ],
   "raw": {
    "name": "易容丹",
    "class": 2,
    "id": 33,
    "icon": 2653,
    "price": 200,
    "desc": "一种可以用来改变自己容貌的丹药。",
    "include": {
     "1": 2653,
     "2": 1
    }
   },
   "item": 2653,
   "quantity": 1,
   "definition": {
    "name": "易容丹",
    "originalId": 2653,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一种非常神奇的丹药，服用后脸部肌肉会变得非常有塑造性，在药效期间只用双手便可改变自身的面貌。",
    "iconPath": "assets/jianghu/mall/2653.png"
   }
  },
  {
   "id": 40,
   "category": 3,
   "name": "赤铜×10",
   "price": 1,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "赤铜是用来打造武器、戒指、挂坠的基本材料。",
   "iconPath": "assets/jianghu/mall/3022.png",
   "rewards": [
    {
     "item": 3022,
     "quantity": 10,
     "definition": {
      "name": "赤铜",
      "originalId": 3022,
      "category": "材料",
      "rewardItem": true,
      "desc": "这是一块赤铜矿，呈赤红色，熔点不高，是用来打造武器、戒指、挂坠的基本材料。",
      "iconPath": "assets/jianghu/mall/3022.png"
     }
    }
   ],
   "raw": {
    "name": "赤铜×10",
    "class": 3,
    "id": 40,
    "icon": 3022,
    "price": 1,
    "desc": "赤铜是用来打造武器、戒指、挂坠的基本材料。",
    "include": {
     "1": 3022,
     "2": 10
    }
   },
   "item": 3022,
   "quantity": 10,
   "definition": {
    "name": "赤铜",
    "originalId": 3022,
    "category": "材料",
    "rewardItem": true,
    "desc": "这是一块赤铜矿，呈赤红色，熔点不高，是用来打造武器、戒指、挂坠的基本材料。",
    "iconPath": "assets/jianghu/mall/3022.png"
   }
  },
  {
   "id": 41,
   "category": 3,
   "name": "黑铁×10",
   "price": 8,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "黑铁是用来打造武器、戒指、挂坠的基本材料。",
   "iconPath": "assets/jianghu/mall/3023.png",
   "rewards": [
    {
     "item": 3023,
     "quantity": 10,
     "definition": {
      "name": "黑铁",
      "originalId": 3023,
      "category": "材料",
      "rewardItem": true,
      "desc": "这是一块黑铁矿，呈黑褐色，外表坚硬，是用来打造武器、戒指、挂坠的基本材料。",
      "iconPath": "assets/jianghu/mall/3023.png"
     }
    }
   ],
   "raw": {
    "name": "黑铁×10",
    "class": 3,
    "id": 41,
    "icon": 3023,
    "price": 8,
    "desc": "黑铁是用来打造武器、戒指、挂坠的基本材料。",
    "include": {
     "1": 3023,
     "2": 10
    }
   },
   "item": 3023,
   "quantity": 10,
   "definition": {
    "name": "黑铁",
    "originalId": 3023,
    "category": "材料",
    "rewardItem": true,
    "desc": "这是一块黑铁矿，呈黑褐色，外表坚硬，是用来打造武器、戒指、挂坠的基本材料。",
    "iconPath": "assets/jianghu/mall/3023.png"
   }
  },
  {
   "id": 42,
   "category": 3,
   "name": "雪银×10",
   "price": 25,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "雪银是用来打造武器、戒指、挂坠的基本材料。",
   "iconPath": "assets/jianghu/mall/3024.png",
   "rewards": [
    {
     "item": 3024,
     "quantity": 10,
     "definition": {
      "name": "雪银",
      "originalId": 3024,
      "category": "材料",
      "rewardItem": true,
      "desc": "这是一块雪银矿，通体雪白，韧性十足，是用来打造武器、戒指、挂坠的基本材料。",
      "iconPath": "assets/jianghu/mall/3024.png"
     }
    }
   ],
   "raw": {
    "name": "雪银×10",
    "class": 3,
    "id": 42,
    "icon": 3024,
    "price": 25,
    "desc": "雪银是用来打造武器、戒指、挂坠的基本材料。",
    "include": {
     "1": 3024,
     "2": 10
    }
   },
   "item": 3024,
   "quantity": 10,
   "definition": {
    "name": "雪银",
    "originalId": 3024,
    "category": "材料",
    "rewardItem": true,
    "desc": "这是一块雪银矿，通体雪白，韧性十足，是用来打造武器、戒指、挂坠的基本材料。",
    "iconPath": "assets/jianghu/mall/3024.png"
   }
  },
  {
   "id": 43,
   "category": 3,
   "name": "紫金×10",
   "price": 80,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "紫金是用来打造武器、戒指、挂坠的基本材料。",
   "iconPath": "assets/jianghu/mall/3025.png",
   "rewards": [
    {
     "item": 3025,
     "quantity": 10,
     "definition": {
      "name": "紫金",
      "originalId": 3025,
      "category": "材料",
      "rewardItem": true,
      "desc": "这是一块紫金矿，透体泛紫，是非常稀有的一种矿石，是用来打造武器、戒指、挂坠的基本材料。",
      "iconPath": "assets/jianghu/mall/3025.png"
     }
    }
   ],
   "raw": {
    "name": "紫金×10",
    "class": 3,
    "id": 43,
    "icon": 3025,
    "price": 80,
    "desc": "紫金是用来打造武器、戒指、挂坠的基本材料。",
    "include": {
     "1": 3025,
     "2": 10
    }
   },
   "item": 3025,
   "quantity": 10,
   "definition": {
    "name": "紫金",
    "originalId": 3025,
    "category": "材料",
    "rewardItem": true,
    "desc": "这是一块紫金矿，透体泛紫，是非常稀有的一种矿石，是用来打造武器、戒指、挂坠的基本材料。",
    "iconPath": "assets/jianghu/mall/3025.png"
   }
  },
  {
   "id": 44,
   "category": 3,
   "name": "昆吾石×10",
   "price": 200,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "昆吾石是用来打造武器、戒指、挂坠的基本材料。",
   "iconPath": "assets/jianghu/mall/3026.png",
   "rewards": [
    {
     "item": 3026,
     "quantity": 10,
     "definition": {
      "name": "昆吾石",
      "originalId": 3026,
      "category": "材料",
      "rewardItem": true,
      "desc": "这是一块昆吾石，据说产自传说中十洲三岛中的流洲，是用来打造武器、戒指的基本材料。",
      "iconPath": "assets/jianghu/mall/3026.png"
     }
    }
   ],
   "raw": {
    "name": "昆吾石×10",
    "class": 3,
    "id": 44,
    "icon": 3026,
    "price": 200,
    "desc": "昆吾石是用来打造武器、戒指、挂坠的基本材料。",
    "include": {
     "1": 3026,
     "2": 10
    }
   },
   "item": 3026,
   "quantity": 10,
   "definition": {
    "name": "昆吾石",
    "originalId": 3026,
    "category": "材料",
    "rewardItem": true,
    "desc": "这是一块昆吾石，据说产自传说中十洲三岛中的流洲，是用来打造武器、戒指的基本材料。",
    "iconPath": "assets/jianghu/mall/3026.png"
   }
  },
  {
   "id": 45,
   "category": 3,
   "name": "粗麻×10",
   "price": 1,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "粗麻是用来制作内甲、腰带、护腕的基本材料。",
   "iconPath": "assets/jianghu/mall/3032.png",
   "rewards": [
    {
     "item": 3032,
     "quantity": 10,
     "definition": {
      "name": "粗麻",
      "originalId": 3032,
      "category": "材料",
      "rewardItem": true,
      "desc": "这是一团粗麻，是最常见的一种材料，是用来缝制衣服、护腕、腰带的基本材料。",
      "iconPath": "assets/jianghu/mall/3032.png"
     }
    }
   ],
   "raw": {
    "name": "粗麻×10",
    "class": 3,
    "id": 45,
    "icon": 3032,
    "price": 1,
    "desc": "粗麻是用来制作内甲、腰带、护腕的基本材料。",
    "include": {
     "1": 3032,
     "2": 10
    }
   },
   "item": 3032,
   "quantity": 10,
   "definition": {
    "name": "粗麻",
    "originalId": 3032,
    "category": "材料",
    "rewardItem": true,
    "desc": "这是一团粗麻，是最常见的一种材料，是用来缝制衣服、护腕、腰带的基本材料。",
    "iconPath": "assets/jianghu/mall/3032.png"
   }
  },
  {
   "id": 46,
   "category": 3,
   "name": "棉花×10",
   "price": 8,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "棉花是用来制作内甲、腰带、护腕的基本材料。",
   "iconPath": "assets/jianghu/mall/3033.png",
   "rewards": [
    {
     "item": 3033,
     "quantity": 10,
     "definition": {
      "name": "棉花",
      "originalId": 3033,
      "category": "材料",
      "rewardItem": true,
      "desc": "这是一团棉花，雪白柔软如云朵一般，是用来缝制衣服、护腕、腰带的基本材料。",
      "iconPath": "assets/jianghu/mall/3033.png"
     }
    }
   ],
   "raw": {
    "name": "棉花×10",
    "class": 3,
    "id": 46,
    "icon": 3033,
    "price": 8,
    "desc": "棉花是用来制作内甲、腰带、护腕的基本材料。",
    "include": {
     "1": 3033,
     "2": 10
    }
   },
   "item": 3033,
   "quantity": 10,
   "definition": {
    "name": "棉花",
    "originalId": 3033,
    "category": "材料",
    "rewardItem": true,
    "desc": "这是一团棉花，雪白柔软如云朵一般，是用来缝制衣服、护腕、腰带的基本材料。",
    "iconPath": "assets/jianghu/mall/3033.png"
   }
  },
  {
   "id": 47,
   "category": 3,
   "name": "蚕丝×10",
   "price": 25,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "蚕丝是用来制作内甲、腰带、护腕的基本材料。",
   "iconPath": "assets/jianghu/mall/3034.png",
   "rewards": [
    {
     "item": 3034,
     "quantity": 10,
     "definition": {
      "name": "蚕丝",
      "originalId": 3034,
      "category": "材料",
      "rewardItem": true,
      "desc": "这是一团蚕丝，是熟蚕结茧后所吐出来的，是用来缝制衣服、护腕、腰带的基本材料。",
      "iconPath": "assets/jianghu/mall/3034.png"
     }
    }
   ],
   "raw": {
    "name": "蚕丝×10",
    "class": 3,
    "id": 47,
    "icon": 3034,
    "price": 25,
    "desc": "蚕丝是用来制作内甲、腰带、护腕的基本材料。",
    "include": {
     "1": 3034,
     "2": 10
    }
   },
   "item": 3034,
   "quantity": 10,
   "definition": {
    "name": "蚕丝",
    "originalId": 3034,
    "category": "材料",
    "rewardItem": true,
    "desc": "这是一团蚕丝，是熟蚕结茧后所吐出来的，是用来缝制衣服、护腕、腰带的基本材料。",
    "iconPath": "assets/jianghu/mall/3034.png"
   }
  },
  {
   "id": 48,
   "category": 3,
   "name": "乌缕×10",
   "price": 80,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "乌缕是用来制作内甲、腰带、护腕的基本材料。",
   "iconPath": "assets/jianghu/mall/3035.png",
   "rewards": [
    {
     "item": 3035,
     "quantity": 10,
     "definition": {
      "name": "乌缕",
      "originalId": 3035,
      "category": "材料",
      "rewardItem": true,
      "desc": "这是一团乌缕丝，咋一看如发丝一般，韧性极强，是用来缝制衣服、护腕、腰带的基本材料。",
      "iconPath": "assets/jianghu/mall/3035.png"
     }
    }
   ],
   "raw": {
    "name": "乌缕×10",
    "class": 3,
    "id": 48,
    "icon": 3035,
    "price": 80,
    "desc": "乌缕是用来制作内甲、腰带、护腕的基本材料。",
    "include": {
     "1": 3035,
     "2": 10
    }
   },
   "item": 3035,
   "quantity": 10,
   "definition": {
    "name": "乌缕",
    "originalId": 3035,
    "category": "材料",
    "rewardItem": true,
    "desc": "这是一团乌缕丝，咋一看如发丝一般，韧性极强，是用来缝制衣服、护腕、腰带的基本材料。",
    "iconPath": "assets/jianghu/mall/3035.png"
   }
  },
  {
   "id": 49,
   "category": 3,
   "name": "青蝉翼×10",
   "price": 200,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "青蝉翼是用来制作内甲、腰带、护腕的基本材料。",
   "iconPath": "assets/jianghu/mall/3036.png",
   "rewards": [
    {
     "item": 3036,
     "quantity": 10,
     "definition": {
      "name": "青蝉翼",
      "originalId": 3036,
      "category": "材料",
      "rewardItem": true,
      "desc": "这是一片青蝉翼，天青蝉褪下的蝉翼，刀枪难入，水火难侵，是用来缝制衣服、护腕、腰带的基本材料。",
      "iconPath": "assets/jianghu/mall/3036.png"
     }
    }
   ],
   "raw": {
    "name": "青蝉翼×10",
    "class": 3,
    "id": 49,
    "icon": 3036,
    "price": 200,
    "desc": "青蝉翼是用来制作内甲、腰带、护腕的基本材料。",
    "include": {
     "1": 3036,
     "2": 10
    }
   },
   "item": 3036,
   "quantity": 10,
   "definition": {
    "name": "青蝉翼",
    "originalId": 3036,
    "category": "材料",
    "rewardItem": true,
    "desc": "这是一片青蝉翼，天青蝉褪下的蝉翼，刀枪难入，水火难侵，是用来缝制衣服、护腕、腰带的基本材料。",
    "iconPath": "assets/jianghu/mall/3036.png"
   }
  },
  {
   "id": 50,
   "category": 3,
   "name": "白炼石×10",
   "price": 2,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "白炼石可以用来淬炼强化武器，使其发挥出更大的威力。",
   "iconPath": "assets/jianghu/mall/3027.png",
   "rewards": [
    {
     "item": 3027,
     "quantity": 10,
     "definition": {
      "name": "白炼石",
      "originalId": 3027,
      "category": "材料",
      "rewardItem": true,
      "desc": "这是一块白色的淬炼石，是从白色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。",
      "iconPath": "assets/jianghu/mall/3027.png"
     }
    }
   ],
   "raw": {
    "name": "白炼石×10",
    "class": 3,
    "id": 50,
    "icon": 3027,
    "price": 2,
    "desc": "白炼石可以用来淬炼强化武器，使其发挥出更大的威力。",
    "include": {
     "1": 3027,
     "2": 10
    }
   },
   "item": 3027,
   "quantity": 10,
   "definition": {
    "name": "白炼石",
    "originalId": 3027,
    "category": "材料",
    "rewardItem": true,
    "desc": "这是一块白色的淬炼石，是从白色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。",
    "iconPath": "assets/jianghu/mall/3027.png"
   }
  },
  {
   "id": 51,
   "category": 3,
   "name": "绿炼石×10",
   "price": 12,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "绿炼石可以用来淬炼强化武器，使其发挥出更大的威力。",
   "iconPath": "assets/jianghu/mall/3028.png",
   "rewards": [
    {
     "item": 3028,
     "quantity": 10,
     "definition": {
      "name": "绿炼石",
      "originalId": 3028,
      "category": "材料",
      "rewardItem": true,
      "desc": "这是一块绿色的淬炼石，是从绿色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。",
      "iconPath": "assets/jianghu/mall/3028.png"
     }
    }
   ],
   "raw": {
    "name": "绿炼石×10",
    "class": 3,
    "id": 51,
    "icon": 3028,
    "price": 12,
    "desc": "绿炼石可以用来淬炼强化武器，使其发挥出更大的威力。",
    "include": {
     "1": 3028,
     "2": 10
    }
   },
   "item": 3028,
   "quantity": 10,
   "definition": {
    "name": "绿炼石",
    "originalId": 3028,
    "category": "材料",
    "rewardItem": true,
    "desc": "这是一块绿色的淬炼石，是从绿色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。",
    "iconPath": "assets/jianghu/mall/3028.png"
   }
  },
  {
   "id": 52,
   "category": 3,
   "name": "蓝炼石×10",
   "price": 30,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "蓝炼石可以用来淬炼强化武器，使其发挥出更大的威力。",
   "iconPath": "assets/jianghu/mall/3029.png",
   "rewards": [
    {
     "item": 3029,
     "quantity": 10,
     "definition": {
      "name": "蓝炼石",
      "originalId": 3029,
      "category": "材料",
      "rewardItem": true,
      "desc": "这是一块蓝色的淬炼石，是从蓝色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。",
      "iconPath": "assets/jianghu/mall/3029.png"
     }
    }
   ],
   "raw": {
    "name": "蓝炼石×10",
    "class": 3,
    "id": 52,
    "icon": 3029,
    "price": 30,
    "desc": "蓝炼石可以用来淬炼强化武器，使其发挥出更大的威力。",
    "include": {
     "1": 3029,
     "2": 10
    }
   },
   "item": 3029,
   "quantity": 10,
   "definition": {
    "name": "蓝炼石",
    "originalId": 3029,
    "category": "材料",
    "rewardItem": true,
    "desc": "这是一块蓝色的淬炼石，是从蓝色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。",
    "iconPath": "assets/jianghu/mall/3029.png"
   }
  },
  {
   "id": 53,
   "category": 3,
   "name": "紫炼石×10",
   "price": 50,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "紫炼石可以用来淬炼强化武器，使其发挥出更大的威力。",
   "iconPath": "assets/jianghu/mall/3030.png",
   "rewards": [
    {
     "item": 3030,
     "quantity": 10,
     "definition": {
      "name": "紫炼石",
      "originalId": 3030,
      "category": "材料",
      "rewardItem": true,
      "desc": "这是一块紫色的淬炼石，是从紫色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。",
      "iconPath": "assets/jianghu/mall/3030.png"
     }
    }
   ],
   "raw": {
    "name": "紫炼石×10",
    "class": 3,
    "id": 53,
    "icon": 3030,
    "price": 50,
    "desc": "紫炼石可以用来淬炼强化武器，使其发挥出更大的威力。",
    "include": {
     "1": 3030,
     "2": 10
    }
   },
   "item": 3030,
   "quantity": 10,
   "definition": {
    "name": "紫炼石",
    "originalId": 3030,
    "category": "材料",
    "rewardItem": true,
    "desc": "这是一块紫色的淬炼石，是从紫色装备中分解出的一种结晶，可以用来淬炼强化自己的武器。",
    "iconPath": "assets/jianghu/mall/3030.png"
   }
  },
  {
   "id": 60,
   "category": 4,
   "name": "银票",
   "price": 100,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "这是聚宝阁的银票，即买即兑，可兑换10000文铜钱。",
   "iconPath": "assets/jianghu/mall/9000.png",
   "rewards": [
    {
     "item": 3001,
     "quantity": 10000,
     "definition": {
      "name": "碎银",
      "originalId": 3001,
      "category": "杂项",
      "rewardItem": true,
      "desc": "银两是江湖中通用的货币，每千文铜钱可兑换成一两白银。",
      "iconPath": "assets/jianghu/mall/3001.png"
     }
    }
   ],
   "raw": {
    "name": "银票",
    "class": 4,
    "id": 60,
    "icon": 9000,
    "price": 100,
    "desc": "这是聚宝阁的银票，即买即兑，可兑换10000文铜钱。",
    "include": {
     "1": 3001,
     "2": 10000
    }
   },
   "item": 3001,
   "quantity": 10000,
   "definition": {
    "name": "碎银",
    "originalId": 3001,
    "category": "杂项",
    "rewardItem": true,
    "desc": "银两是江湖中通用的货币，每千文铜钱可兑换成一两白银。",
    "iconPath": "assets/jianghu/mall/3001.png"
   }
  },
  {
   "id": 61,
   "category": 4,
   "name": "夜明灯",
   "price": 80,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "夜明灯可自动照亮一大片范围，可持续使用一周之久。",
   "iconPath": "assets/jianghu/mall/3703.png",
   "rewards": [
    {
     "item": 3703,
     "quantity": 1,
     "definition": {
      "name": "夜明灯",
      "originalId": 3703,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一盏奇特的灯笼，可以在黑暗的地方会发出明亮的火光，但是在明亮的地方却不会发出光芒，可持续使用一周之久。",
      "iconPath": "assets/jianghu/mall/3703.png"
     }
    }
   ],
   "raw": {
    "name": "夜明灯",
    "class": 4,
    "id": 61,
    "icon": 3703,
    "price": 80,
    "desc": "夜明灯可自动照亮一大片范围，可持续使用一周之久。",
    "include": {
     "1": 3703,
     "2": 1
    }
   },
   "item": 3703,
   "quantity": 1,
   "definition": {
    "name": "夜明灯",
    "originalId": 3703,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一盏奇特的灯笼，可以在黑暗的地方会发出明亮的火光，但是在明亮的地方却不会发出光芒，可持续使用一周之久。",
    "iconPath": "assets/jianghu/mall/3703.png"
   }
  },
  {
   "id": 62,
   "category": 4,
   "name": "药王锄",
   "price": 1000,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "加快300%采药速度，有几率挖出双倍收获。\n※#a10000#本道具永不损坏#\n※#a10000#多个道具无法累加速度",
   "iconPath": "assets/jianghu/mall/3723.png",
   "rewards": [
    {
     "item": 3723,
     "quantity": 1,
     "definition": {
      "name": "药王锄",
      "originalId": 3723,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这把药锄是药王谷独传圣物，可加快300%的采药速度，并且有一定概率双倍收获。\n\n#a10000#「蓝鲸品质保证，永不损坏」",
      "iconPath": "assets/jianghu/mall/3723.png"
     }
    }
   ],
   "raw": {
    "name": "药王锄",
    "class": 4,
    "id": 62,
    "icon": 3723,
    "price": 1000,
    "desc": "加快300%采药速度，有几率挖出双倍收获。\n※#a10000#本道具永不损坏#\n※#a10000#多个道具无法累加速度",
    "include": {
     "1": 3723,
     "2": 1
    }
   },
   "item": 3723,
   "quantity": 1,
   "definition": {
    "name": "药王锄",
    "originalId": 3723,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这把药锄是药王谷独传圣物，可加快300%的采药速度，并且有一定概率双倍收获。\n\n#a10000#「蓝鲸品质保证，永不损坏」",
    "iconPath": "assets/jianghu/mall/3723.png"
   }
  },
  {
   "id": 63,
   "category": 4,
   "name": "天工镐",
   "price": 1000,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "加快300%挖矿速度，有几率挖出双倍收获。\n※#a10000#本道具永不损坏#\n※#a10000#多个道具无法累加速度",
   "iconPath": "assets/jianghu/mall/3724.png",
   "rewards": [
    {
     "item": 3724,
     "quantity": 1,
     "definition": {
      "name": "天工镐",
      "originalId": 3724,
      "category": "杂项",
      "rewardItem": true,
      "desc": "不知道哪位巧匠打造的矿镐，可加快300%的挖矿速度，并且有一定概率双倍收获。\n\n#a10000#「蓝鲸品质保证，永不损坏」",
      "iconPath": "assets/jianghu/mall/3724.png"
     }
    }
   ],
   "raw": {
    "name": "天工镐",
    "class": 4,
    "id": 63,
    "icon": 3724,
    "price": 1000,
    "desc": "加快300%挖矿速度，有几率挖出双倍收获。\n※#a10000#本道具永不损坏#\n※#a10000#多个道具无法累加速度",
    "include": {
     "1": 3724,
     "2": 1
    }
   },
   "item": 3724,
   "quantity": 1,
   "definition": {
    "name": "天工镐",
    "originalId": 3724,
    "category": "杂项",
    "rewardItem": true,
    "desc": "不知道哪位巧匠打造的矿镐，可加快300%的挖矿速度，并且有一定概率双倍收获。\n\n#a10000#「蓝鲸品质保证，永不损坏」",
    "iconPath": "assets/jianghu/mall/3724.png"
   }
  },
  {
   "id": 64,
   "category": 4,
   "name": "鲁班斧",
   "price": 1000,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "加快300%伐木速度，有几率挖出双倍收获。\n※#a10000#本道具永不损坏#\n※#a10000#多个道具无法累加速度",
   "iconPath": "assets/jianghu/mall/3726.png",
   "rewards": [
    {
     "item": 3726,
     "quantity": 1,
     "definition": {
      "name": "鲁班斧",
      "originalId": 3726,
      "category": "杂项",
      "rewardItem": true,
      "desc": "传说名匠鲁班设计的伐木斧，可加快300%的伐木速度，并且有一定概率双倍收获。\n\n#a10000#「蓝鲸品质保证，永不损坏」",
      "iconPath": "assets/jianghu/mall/3726.png"
     }
    }
   ],
   "raw": {
    "name": "鲁班斧",
    "class": 4,
    "id": 64,
    "icon": 3726,
    "price": 1000,
    "desc": "加快300%伐木速度，有几率挖出双倍收获。\n※#a10000#本道具永不损坏#\n※#a10000#多个道具无法累加速度",
    "include": {
     "1": 3726,
     "2": 1
    }
   },
   "item": 3726,
   "quantity": 1,
   "definition": {
    "name": "鲁班斧",
    "originalId": 3726,
    "category": "杂项",
    "rewardItem": true,
    "desc": "传说名匠鲁班设计的伐木斧，可加快300%的伐木速度，并且有一定概率双倍收获。\n\n#a10000#「蓝鲸品质保证，永不损坏」",
    "iconPath": "assets/jianghu/mall/3726.png"
   }
  },
  {
   "id": 65,
   "category": 4,
   "name": "驮马",
   "price": 600,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "专门用来运货的驮马，提升200%运镖速度。也可在镖局安排协助伙伴运镖（需伙伴至少达到50级）\n※#a10000#此驮马不会死#\n※#a10000#多匹驮马无法累加速度",
   "iconPath": "assets/jianghu/mall/3730.png",
   "rewards": [
    {
     "item": 3730,
     "quantity": 1,
     "definition": {
      "name": "驮马",
      "originalId": 3730,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一匹驮马，可以提升200%的运镖速度。也可在镖局安排协助伙伴运镖（需伙伴至少达到50级）",
      "iconPath": "assets/jianghu/mall/3730.png"
     }
    }
   ],
   "raw": {
    "name": "驮马",
    "class": 4,
    "id": 65,
    "icon": 3730,
    "price": 600,
    "desc": "专门用来运货的驮马，提升200%运镖速度。也可在镖局安排协助伙伴运镖（需伙伴至少达到50级）\n※#a10000#此驮马不会死#\n※#a10000#多匹驮马无法累加速度",
    "include": {
     "1": 3730,
     "2": 1
    }
   },
   "item": 3730,
   "quantity": 1,
   "definition": {
    "name": "驮马",
    "originalId": 3730,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一匹驮马，可以提升200%的运镖速度。也可在镖局安排协助伙伴运镖（需伙伴至少达到50级）",
    "iconPath": "assets/jianghu/mall/3730.png"
   }
  },
  {
   "id": 66,
   "category": 4,
   "name": "丙型傀儡Ⅲ",
   "price": 100,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "将傀儡放置在资源点上可自动采集，采集效率：80%\n#a10000#※可在世界地图上一键收取资源",
   "iconPath": "assets/jianghu/mall/3735.png",
   "rewards": [
    {
     "item": 3735,
     "quantity": 1,
     "definition": {
      "name": "丙型傀儡Ⅲ",
      "originalId": 3735,
      "category": "杂项",
      "rewardItem": true,
      "desc": "古代墨门弟子为了腾出更多的时间来研究机关术，于是专门设计了一种可以采集资源的丙型机关人，将其放置在资源点就会开始自动采集资源。\n采集效率：80%\n#a10000#(可在世界地图上一键收取放置了采集傀儡的资源)",
      "iconPath": "assets/jianghu/mall/3735.png",
      "dz_equip": 80,
      "type": 38,
      "id": 3735,
      "icon": 3735,
      "price": 1000
     }
    }
   ],
   "raw": {
    "name": "丙型傀儡Ⅲ",
    "class": 4,
    "id": 66,
    "icon": 3735,
    "price": 100,
    "desc": "将傀儡放置在资源点上可自动采集，采集效率：80%\n#a10000#※可在世界地图上一键收取资源",
    "include": {
     "1": 3735,
     "2": 1
    }
   },
   "item": 3735,
   "quantity": 1,
   "definition": {
    "name": "丙型傀儡Ⅲ",
    "originalId": 3735,
    "category": "杂项",
    "rewardItem": true,
    "desc": "古代墨门弟子为了腾出更多的时间来研究机关术，于是专门设计了一种可以采集资源的丙型机关人，将其放置在资源点就会开始自动采集资源。\n采集效率：80%\n#a10000#(可在世界地图上一键收取放置了采集傀儡的资源)",
    "iconPath": "assets/jianghu/mall/3735.png",
    "dz_equip": 80,
    "type": 38,
    "id": 3735,
    "icon": 3735,
    "price": 1000
   }
  },
  {
   "id": 67,
   "category": 4,
   "name": "丙型傀儡Max",
   "price": 400,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "墨门机关巅峰之作，放置在资源点上就会自动采集资源，采集效率：100%\n#a10000#※可在世界地图上一键收取资源",
   "iconPath": "assets/jianghu/mall/3736.png",
   "rewards": [
    {
     "item": 3736,
     "quantity": 1,
     "definition": {
      "name": "丙型傀儡M",
      "originalId": 3736,
      "category": "杂项",
      "rewardItem": true,
      "desc": "古代墨门弟子为了腾出更多的时间来研究机关术，于是专门设计了一种可以采集资源的机关人，将其放置在资源点就会开始自动采集资源。\n采集效率：100%\n#a10000#(可在世界地图上一键收取放置了采集傀儡的资源)",
      "iconPath": "assets/jianghu/mall/3736.png",
      "dz_equip": 100,
      "type": 38,
      "id": 3736,
      "icon": 3736,
      "price": 2000
     }
    }
   ],
   "raw": {
    "name": "丙型傀儡Max",
    "class": 4,
    "id": 67,
    "icon": 3736,
    "price": 400,
    "desc": "墨门机关巅峰之作，放置在资源点上就会自动采集资源，采集效率：100%\n#a10000#※可在世界地图上一键收取资源",
    "include": {
     "1": 3736,
     "2": 1
    }
   },
   "item": 3736,
   "quantity": 1,
   "definition": {
    "name": "丙型傀儡M",
    "originalId": 3736,
    "category": "杂项",
    "rewardItem": true,
    "desc": "古代墨门弟子为了腾出更多的时间来研究机关术，于是专门设计了一种可以采集资源的机关人，将其放置在资源点就会开始自动采集资源。\n采集效率：100%\n#a10000#(可在世界地图上一键收取放置了采集傀儡的资源)",
    "iconPath": "assets/jianghu/mall/3736.png",
    "dz_equip": 100,
    "type": 38,
    "id": 3736,
    "icon": 3736,
    "price": 2000
   }
  },
  {
   "id": 68,
   "category": 4,
   "name": "窥天镜×5",
   "price": 100,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "窥天镜由天机阁巧匠所制，可显示开始最远9格的范围。",
   "iconPath": "assets/jianghu/mall/3706.png",
   "rewards": [
    {
     "item": 3706,
     "quantity": 5,
     "definition": {
      "name": "窥天镜",
      "originalId": 3706,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一种神奇的望远工具，由天机阁巧匠所制，使用后可以显示当前位置开始最远#a10000#9格#的地方。",
      "iconPath": "assets/jianghu/mall/3706.png"
     }
    }
   ],
   "raw": {
    "name": "窥天镜×5",
    "class": 4,
    "id": 68,
    "icon": 3706,
    "price": 100,
    "desc": "窥天镜由天机阁巧匠所制，可显示开始最远9格的范围。",
    "include": {
     "1": 3706,
     "2": 5
    }
   },
   "item": 3706,
   "quantity": 5,
   "definition": {
    "name": "窥天镜",
    "originalId": 3706,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一种神奇的望远工具，由天机阁巧匠所制，使用后可以显示当前位置开始最远#a10000#9格#的地方。",
    "iconPath": "assets/jianghu/mall/3706.png"
   }
  },
  {
   "id": 69,
   "category": 4,
   "name": "神行符",
   "price": 1,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "这是张皱巴巴的符咒，使用之后可瞬间回到重生点。",
   "iconPath": "assets/jianghu/mall/3719.png",
   "rewards": [
    {
     "item": 3719,
     "quantity": 1,
     "definition": {
      "name": "神行符",
      "originalId": 3719,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一张皱巴巴的符咒，似乎拥有神秘的力量，使用之后可瞬间回到落脚点。\n\n当前落脚点：#a10000#sta_GetPStr('ChongShengDian')",
      "iconPath": "assets/jianghu/mall/3719.png"
     }
    }
   ],
   "raw": {
    "name": "神行符",
    "class": 4,
    "id": 69,
    "icon": 3719,
    "price": 1,
    "desc": "这是张皱巴巴的符咒，使用之后可瞬间回到重生点。",
    "include": {
     "1": 3719,
     "2": 1
    }
   },
   "item": 3719,
   "quantity": 1,
   "definition": {
    "name": "神行符",
    "originalId": 3719,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一张皱巴巴的符咒，似乎拥有神秘的力量，使用之后可瞬间回到落脚点。\n\n当前落脚点：#a10000#sta_GetPStr('ChongShengDian')",
    "iconPath": "assets/jianghu/mall/3719.png"
   }
  },
  {
   "id": 70,
   "category": 4,
   "name": "改名卡",
   "price": 500,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "这是张官府发放的文牒，可以给自己重新取个响亮的名号。\n#a10000#【注意：修改名称后将会自动上传存档数据】",
   "iconPath": "assets/jianghu/mall/3731.png",
   "rewards": [
    {
     "item": 3731,
     "quantity": 1,
     "definition": {
      "name": "改名卡",
      "originalId": 3731,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一张官府发放的改名卡，使用后可以给自己重新取一个响亮的名号。\n\n#a10000#【注意：修改名称后将会自动上传存档数据】",
      "iconPath": "assets/jianghu/mall/3731.png"
     }
    }
   ],
   "raw": {
    "name": "改名卡",
    "class": 4,
    "id": 70,
    "icon": 3731,
    "price": 500,
    "desc": "这是张官府发放的文牒，可以给自己重新取个响亮的名号。\n#a10000#【注意：修改名称后将会自动上传存档数据】",
    "include": {
     "1": 3731,
     "2": 1
    }
   },
   "item": 3731,
   "quantity": 1,
   "definition": {
    "name": "改名卡",
    "originalId": 3731,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一张官府发放的改名卡，使用后可以给自己重新取一个响亮的名号。\n\n#a10000#【注意：修改名称后将会自动上传存档数据】",
    "iconPath": "assets/jianghu/mall/3731.png"
   }
  },
  {
   "id": 71,
   "category": 4,
   "name": "马车票",
   "price": 150,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "江湖车行发行的车票，可随时叫唤马车，招手即停且无需车费，每张车票可使用一周，购买多张可累加。",
   "iconPath": "assets/jianghu/mall/3773.png",
   "rewards": [
    {
     "item": 3773,
     "quantity": 1,
     "definition": {
      "name": "马车票",
      "originalId": 3773,
      "category": "杂项",
      "rewardItem": true,
      "desc": "江湖马车行发行的车票，可随时叫唤马车，招手即停且无需车费，能自由往来于江湖各地，天数消耗完后车票会自动消失。",
      "iconPath": "assets/jianghu/mall/3773.png"
     }
    }
   ],
   "raw": {
    "name": "马车票",
    "class": 4,
    "id": 71,
    "icon": 3773,
    "price": 150,
    "desc": "江湖车行发行的车票，可随时叫唤马车，招手即停且无需车费，每张车票可使用一周，购买多张可累加。",
    "include": {
     "1": 3773,
     "2": 1
    }
   },
   "item": 3773,
   "quantity": 1,
   "definition": {
    "name": "马车票",
    "originalId": 3773,
    "category": "杂项",
    "rewardItem": true,
    "desc": "江湖马车行发行的车票，可随时叫唤马车，招手即停且无需车费，能自由往来于江湖各地，天数消耗完后车票会自动消失。",
    "iconPath": "assets/jianghu/mall/3773.png"
   }
  },
  {
   "id": 72,
   "category": 4,
   "name": "家宅改名卡",
   "price": 500,
   "currency": "yuanbao",
   "stockLimit": null,
   "description": "这是一张官府发放的家宅改名卡，使用后可以给自己的家宅重新取一个名字。\n#a10000#【注意：修改家宅名称将会上传当前数据】",
   "iconPath": "assets/jianghu/mall/3747.png",
   "rewards": [
    {
     "item": 3747,
     "quantity": 1,
     "definition": {
      "name": "家宅改名卡",
      "originalId": 3747,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一张官府发放的家宅改名卡，使用后可以给自己的家宅重新取一个名字。\n\n#a10000#【注意：修改家宅名称将会上传当前数据】",
      "iconPath": "assets/jianghu/mall/3747.png"
     }
    }
   ],
   "raw": {
    "name": "家宅改名卡",
    "class": 4,
    "id": 72,
    "icon": 3747,
    "price": 500,
    "desc": "这是一张官府发放的家宅改名卡，使用后可以给自己的家宅重新取一个名字。\n#a10000#【注意：修改家宅名称将会上传当前数据】",
    "include": {
     "1": 3747,
     "2": 1
    }
   },
   "item": 3747,
   "quantity": 1,
   "definition": {
    "name": "家宅改名卡",
    "originalId": 3747,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一张官府发放的家宅改名卡，使用后可以给自己的家宅重新取一个名字。\n\n#a10000#【注意：修改家宅名称将会上传当前数据】",
    "iconPath": "assets/jianghu/mall/3747.png"
   }
  },
  {
   "id": 100,
   "category": 6,
   "name": "天罗衫",
   "price": 1000,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "此衫乃是上古天罗教的服饰，以轻如雾谷、薄如蝉翼的纱罗制成的衫子，十分轻盈飘逸。",
   "iconPath": "assets/jianghu/mall/7051.png",
   "rewards": [
    {
     "item": 7051,
     "quantity": 1,
     "definition": {
      "name": "天罗衫",
      "originalId": 7051,
      "category": "杂项",
      "rewardItem": true,
      "desc": "此衫乃是上古天罗教的服饰，以轻如雾谷、薄如蝉翼的纱罗制成的衫子，十分轻盈飘逸。",
      "iconPath": "assets/jianghu/mall/7051.png"
     }
    }
   ],
   "raw": {
    "name": "天罗衫",
    "class": 6,
    "id": 100,
    "icon": 7051,
    "price": 1000,
    "desc": "此衫乃是上古天罗教的服饰，以轻如雾谷、薄如蝉翼的纱罗制成的衫子，十分轻盈飘逸。",
    "include": {
     "1": 7051,
     "2": 1
    }
   },
   "item": 7051,
   "quantity": 1,
   "definition": {
    "name": "天罗衫",
    "originalId": 7051,
    "category": "杂项",
    "rewardItem": true,
    "desc": "此衫乃是上古天罗教的服饰，以轻如雾谷、薄如蝉翼的纱罗制成的衫子，十分轻盈飘逸。",
    "iconPath": "assets/jianghu/mall/7051.png"
   }
  },
  {
   "id": 101,
   "category": 6,
   "name": "玄武袍",
   "price": 1000,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "据说此袍出自江湖上一位神龙见首不见尾的制衣高人之手，通体藏青，衣袖与下襟处的精妙刺绣合起来刚好是只玄武神兽，乃难得一见的宝衣。",
   "iconPath": "assets/jianghu/mall/7052.png",
   "rewards": [
    {
     "item": 7052,
     "quantity": 1,
     "definition": {
      "name": "玄武袍",
      "originalId": 7052,
      "category": "杂项",
      "rewardItem": true,
      "desc": "据说此袍出自江湖上一位神龙见首不见尾的制衣高人之手，通体藏青，衣袖与下襟处的精妙刺绣合起来刚好是只玄武神兽，乃难得一见的宝衣。",
      "iconPath": "assets/jianghu/mall/7052.png"
     }
    }
   ],
   "raw": {
    "name": "玄武袍",
    "class": 6,
    "id": 101,
    "icon": 7052,
    "price": 1000,
    "desc": "据说此袍出自江湖上一位神龙见首不见尾的制衣高人之手，通体藏青，衣袖与下襟处的精妙刺绣合起来刚好是只玄武神兽，乃难得一见的宝衣。",
    "include": {
     "1": 7052,
     "2": 1
    }
   },
   "item": 7052,
   "quantity": 1,
   "definition": {
    "name": "玄武袍",
    "originalId": 7052,
    "category": "杂项",
    "rewardItem": true,
    "desc": "据说此袍出自江湖上一位神龙见首不见尾的制衣高人之手，通体藏青，衣袖与下襟处的精妙刺绣合起来刚好是只玄武神兽，乃难得一见的宝衣。",
    "iconPath": "assets/jianghu/mall/7052.png"
   }
  },
  {
   "id": 102,
   "category": 6,
   "name": "逍遥衫",
   "price": 1200,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "“此生逍遥天休问,古来万事东流水。”整件衣衫有如一幅泼墨山水画，黑白两色配着襟上的盘扣与错针刺绣，更显超然。",
   "iconPath": "assets/jianghu/mall/7053.png",
   "rewards": [
    {
     "item": 7053,
     "quantity": 1,
     "definition": {
      "name": "逍遥衫",
      "originalId": 7053,
      "category": "杂项",
      "rewardItem": true,
      "desc": "“此生逍遥天休问,古来万事东流水。”整件衣衫有如一幅泼墨山水画，黑白两色配着襟上的盘扣与错针刺绣，更显超然。",
      "iconPath": "assets/jianghu/mall/7053.png"
     }
    }
   ],
   "raw": {
    "name": "逍遥衫",
    "class": 6,
    "id": 102,
    "icon": 7053,
    "price": 1200,
    "desc": "“此生逍遥天休问,古来万事东流水。”整件衣衫有如一幅泼墨山水画，黑白两色配着襟上的盘扣与错针刺绣，更显超然。",
    "include": {
     "1": 7053,
     "2": 1
    }
   },
   "item": 7053,
   "quantity": 1,
   "definition": {
    "name": "逍遥衫",
    "originalId": 7053,
    "category": "杂项",
    "rewardItem": true,
    "desc": "“此生逍遥天休问,古来万事东流水。”整件衣衫有如一幅泼墨山水画，黑白两色配着襟上的盘扣与错针刺绣，更显超然。",
    "iconPath": "assets/jianghu/mall/7053.png"
   }
  },
  {
   "id": 103,
   "category": 6,
   "name": "云霞袍 ",
   "price": 1200,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "此袍出自一位苏绣大师之手，上好的红色织锦，配以细丝金线镶边刺绣，有如通红的云霞一般，华丽而不失贵气，多受江湖世家公子所喜爱",
   "iconPath": "assets/jianghu/mall/7056.png",
   "rewards": [
    {
     "item": 7056,
     "quantity": 1,
     "definition": {
      "name": "云霞袍",
      "originalId": 7056,
      "category": "杂项",
      "rewardItem": true,
      "desc": "此袍出自一位苏绣大师之手，上好的红色织锦，配以细丝金线镶边刺绣，有如通红的云霞一般，华丽而不失贵气，多受江湖世家人士所喜爱。",
      "iconPath": "assets/jianghu/mall/7056.png"
     }
    }
   ],
   "raw": {
    "name": "云霞袍 ",
    "class": 6,
    "id": 103,
    "icon": 7056,
    "price": 1200,
    "desc": "此袍出自一位苏绣大师之手，上好的红色织锦，配以细丝金线镶边刺绣，有如通红的云霞一般，华丽而不失贵气，多受江湖世家公子所喜爱",
    "include": {
     "1": 7056,
     "2": 1
    }
   },
   "item": 7056,
   "quantity": 1,
   "definition": {
    "name": "云霞袍",
    "originalId": 7056,
    "category": "杂项",
    "rewardItem": true,
    "desc": "此袍出自一位苏绣大师之手，上好的红色织锦，配以细丝金线镶边刺绣，有如通红的云霞一般，华丽而不失贵气，多受江湖世家人士所喜爱。",
    "iconPath": "assets/jianghu/mall/7056.png"
   }
  },
  {
   "id": 104,
   "category": 6,
   "name": "天鸾袍 ",
   "price": 1400,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一套利落的暗色长袍，袖口紧箍，衣领直立，做工非常细致，毫无拖沓之感，穿着行走在江湖上，迎面便能给人带来凌厉压迫之感。",
   "iconPath": "assets/jianghu/mall/7057.png",
   "rewards": [
    {
     "item": 7057,
     "quantity": 1,
     "definition": {
      "name": "天鸾袍",
      "originalId": 7057,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套利落的暗色长袍，袖口紧箍，衣领直立，做工非常细致，毫无拖沓之感，穿着行走在江湖上，迎面便能给人带来凌厉压迫之感。",
      "iconPath": "assets/jianghu/mall/7057.png"
     }
    }
   ],
   "raw": {
    "name": "天鸾袍 ",
    "class": 6,
    "id": 104,
    "icon": 7057,
    "price": 1400,
    "desc": "这是一套利落的暗色长袍，袖口紧箍，衣领直立，做工非常细致，毫无拖沓之感，穿着行走在江湖上，迎面便能给人带来凌厉压迫之感。",
    "include": {
     "1": 7057,
     "2": 1
    }
   },
   "item": 7057,
   "quantity": 1,
   "definition": {
    "name": "天鸾袍",
    "originalId": 7057,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套利落的暗色长袍，袖口紧箍，衣领直立，做工非常细致，毫无拖沓之感，穿着行走在江湖上，迎面便能给人带来凌厉压迫之感。",
    "iconPath": "assets/jianghu/mall/7057.png"
   }
  },
  {
   "id": 105,
   "category": 6,
   "name": "月华长衫",
   "price": 1500,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一套通体淡黄的长衫，下摆褶褶迎风微动，好似月华流淌，穿在身上舒适轻便，有一股儒雅出尘的气质。",
   "iconPath": "assets/jianghu/mall/7058.png",
   "rewards": [
    {
     "item": 7058,
     "quantity": 1,
     "definition": {
      "name": "月华长衫",
      "originalId": 7058,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套通体淡黄的长衫，下摆褶褶迎风微动，好似月华流淌，穿在身上舒适轻便，有一股儒雅出尘的气质。",
      "iconPath": "assets/jianghu/mall/7058.png"
     }
    }
   ],
   "raw": {
    "name": "月华长衫",
    "class": 6,
    "id": 105,
    "icon": 7058,
    "price": 1500,
    "desc": "这是一套通体淡黄的长衫，下摆褶褶迎风微动，好似月华流淌，穿在身上舒适轻便，有一股儒雅出尘的气质。",
    "include": {
     "1": 7058,
     "2": 1
    }
   },
   "item": 7058,
   "quantity": 1,
   "definition": {
    "name": "月华长衫",
    "originalId": 7058,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套通体淡黄的长衫，下摆褶褶迎风微动，好似月华流淌，穿在身上舒适轻便，有一股儒雅出尘的气质。",
    "iconPath": "assets/jianghu/mall/7058.png"
   }
  },
  {
   "id": 106,
   "category": 6,
   "name": "青羽衫",
   "price": 1400,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "此衫通体素青，由轻盈的烟纱所制，有如逶迤散花的绿叶一般，淡雅中透着几分出尘的意味，穿在身上优雅华贵，甚至有飘飘欲仙之感。",
   "iconPath": "assets/jianghu/mall/7060.png",
   "rewards": [
    {
     "item": 7060,
     "quantity": 1,
     "definition": {
      "name": "青羽衫",
      "originalId": 7060,
      "category": "杂项",
      "rewardItem": true,
      "desc": "此衫通体翠绿，由轻盈的烟纱所制，有如逶迤散花的绿叶一般，淡雅中透着几分出尘的意味，穿在身上优雅华贵，甚至有飘飘欲仙之感。",
      "iconPath": "assets/jianghu/mall/7060.png"
     }
    }
   ],
   "raw": {
    "name": "青羽衫",
    "class": 6,
    "id": 106,
    "icon": 7060,
    "price": 1400,
    "desc": "此衫通体素青，由轻盈的烟纱所制，有如逶迤散花的绿叶一般，淡雅中透着几分出尘的意味，穿在身上优雅华贵，甚至有飘飘欲仙之感。",
    "include": {
     "1": 7060,
     "2": 1
    }
   },
   "item": 7060,
   "quantity": 1,
   "definition": {
    "name": "青羽衫",
    "originalId": 7060,
    "category": "杂项",
    "rewardItem": true,
    "desc": "此衫通体翠绿，由轻盈的烟纱所制，有如逶迤散花的绿叶一般，淡雅中透着几分出尘的意味，穿在身上优雅华贵，甚至有飘飘欲仙之感。",
    "iconPath": "assets/jianghu/mall/7060.png"
   }
  },
  {
   "id": 107,
   "category": 6,
   "name": "青昱长衫",
   "price": 1400,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一身淡青色的长衫，下襟由一层层的薄纱相重叠，腰带是特殊裁剪的形状，一块小玉佩垂落下来，远远望去如仙人迎风而立一般。",
   "iconPath": "assets/jianghu/mall/7075.png",
   "rewards": [
    {
     "item": 7075,
     "quantity": 1,
     "definition": {
      "name": "青昱长衫",
      "originalId": 7075,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一身淡青色的长衫，下襟由一层层的薄纱相重叠，腰带是特殊裁剪的形状，一块小玉佩垂落下来，远远望去如仙人迎风而立一般。",
      "iconPath": "assets/jianghu/mall/7075.png"
     }
    }
   ],
   "raw": {
    "name": "青昱长衫",
    "class": 6,
    "id": 107,
    "icon": 7075,
    "price": 1400,
    "desc": "这是一身淡青色的长衫，下襟由一层层的薄纱相重叠，腰带是特殊裁剪的形状，一块小玉佩垂落下来，远远望去如仙人迎风而立一般。",
    "include": {
     "1": 7075,
     "2": 1
    }
   },
   "item": 7075,
   "quantity": 1,
   "definition": {
    "name": "青昱长衫",
    "originalId": 7075,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一身淡青色的长衫，下襟由一层层的薄纱相重叠，腰带是特殊裁剪的形状，一块小玉佩垂落下来，远远望去如仙人迎风而立一般。",
    "iconPath": "assets/jianghu/mall/7075.png"
   }
  },
  {
   "id": 108,
   "category": 6,
   "name": "浅翡白衫",
   "price": 1500,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这套长衫通体淡黄，襟口与下摆以浅绿色点缀，和谐相融。肩颈坠饰与下方繁复的腰带相呼应，十分别致，纷乱中不失美感。",
   "iconPath": "assets/jianghu/mall/7082.png",
   "rewards": [
    {
     "item": 7082,
     "quantity": 1,
     "definition": {
      "name": "浅翡白衫",
      "originalId": 7082,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套出自蜀绣大师之手的长衫，通体淡黄，襟口与下摆以浅绿色点缀，和谐相融。肩颈坠饰与下方繁复的腰带相呼应，十分别致，纷乱中不失美感。",
      "iconPath": "assets/jianghu/mall/7082.png"
     }
    }
   ],
   "raw": {
    "name": "浅翡白衫",
    "class": 6,
    "id": 108,
    "icon": 7082,
    "price": 1500,
    "desc": "这套长衫通体淡黄，襟口与下摆以浅绿色点缀，和谐相融。肩颈坠饰与下方繁复的腰带相呼应，十分别致，纷乱中不失美感。",
    "include": {
     "1": 7082,
     "2": 1
    }
   },
   "item": 7082,
   "quantity": 1,
   "definition": {
    "name": "浅翡白衫",
    "originalId": 7082,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套出自蜀绣大师之手的长衫，通体淡黄，襟口与下摆以浅绿色点缀，和谐相融。肩颈坠饰与下方繁复的腰带相呼应，十分别致，纷乱中不失美感。",
    "iconPath": "assets/jianghu/mall/7082.png"
   }
  },
  {
   "id": 109,
   "category": 6,
   "name": "莲云丝衫",
   "price": 1300,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是套做工精致的长衫，内衬是上好的白绸，外衫是云纹薄纱所制，下襟铺满了向上渐变的莲花暗纹，穿在身上气质出尘。",
   "iconPath": "assets/jianghu/mall/7083.png",
   "rewards": [
    {
     "item": 7083,
     "quantity": 1,
     "definition": {
      "name": "莲云丝衫",
      "originalId": 7083,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套华贵的长衫，内衬是上好的白绸，用丝线绣着浅粉色的花朵图样，外衫是云纹薄纱所制，下襟铺满了向上渐变的莲花暗纹，穿在身上气质出尘。",
      "iconPath": "assets/jianghu/mall/7083.png"
     }
    }
   ],
   "raw": {
    "name": "莲云丝衫",
    "class": 6,
    "id": 109,
    "icon": 7083,
    "price": 1300,
    "desc": "这是套做工精致的长衫，内衬是上好的白绸，外衫是云纹薄纱所制，下襟铺满了向上渐变的莲花暗纹，穿在身上气质出尘。",
    "include": {
     "1": 7083,
     "2": 1
    }
   },
   "item": 7083,
   "quantity": 1,
   "definition": {
    "name": "莲云丝衫",
    "originalId": 7083,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套华贵的长衫，内衬是上好的白绸，用丝线绣着浅粉色的花朵图样，外衫是云纹薄纱所制，下襟铺满了向上渐变的莲花暗纹，穿在身上气质出尘。",
    "iconPath": "assets/jianghu/mall/7083.png"
   }
  },
  {
   "id": 110,
   "category": 6,
   "name": "赤焰袍",
   "price": 1100,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一件通体赤红的长袍，腕口紧箍，腰间配有银线编制的细长流苏，为整体增添一份灵动，穿此长袍行走江湖，给人以杀伐果决之感。",
   "iconPath": "assets/jianghu/mall/7094.png",
   "rewards": [
    {
     "item": 7094,
     "quantity": 1,
     "definition": {
      "name": "赤焰袍",
      "originalId": 7094,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件通体赤红的长袍，腕口紧箍，腰间配有银线编制的细长流苏，为整体增添一份灵动，穿此长袍行走江湖，给人以杀伐果决之感。",
      "iconPath": "assets/jianghu/mall/7094.png"
     }
    }
   ],
   "raw": {
    "name": "赤焰袍",
    "class": 6,
    "id": 110,
    "icon": 7094,
    "price": 1100,
    "desc": "这是一件通体赤红的长袍，腕口紧箍，腰间配有银线编制的细长流苏，为整体增添一份灵动，穿此长袍行走江湖，给人以杀伐果决之感。",
    "include": {
     "1": 7094,
     "2": 1
    }
   },
   "item": 7094,
   "quantity": 1,
   "definition": {
    "name": "赤焰袍",
    "originalId": 7094,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件通体赤红的长袍，腕口紧箍，腰间配有银线编制的细长流苏，为整体增添一份灵动，穿此长袍行走江湖，给人以杀伐果决之感。",
    "iconPath": "assets/jianghu/mall/7094.png"
   }
  },
  {
   "id": 111,
   "category": 6,
   "name": "紫鸢锦衫",
   "price": 1200,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "此锦衫裁剪考究，衣领直立，下摆飘逸。衣身白紫相间，衣襟右衽，犹如白袍之上攀附朵朵紫色鸢尾，穿上此衫为人增添一分绝世出尘之感。",
   "iconPath": "assets/jianghu/mall/7096.png",
   "rewards": [
    {
     "item": 7096,
     "quantity": 1,
     "definition": {
      "name": "紫鸢锦衫",
      "originalId": 7096,
      "category": "杂项",
      "rewardItem": true,
      "desc": "此锦衫裁剪考究，衣领直立，下摆飘逸。衣身白紫相间，衣襟右衽，犹如白袍之上攀附朵朵紫色鸢尾，穿上此衫为人增添一分绝世出尘之感。",
      "iconPath": "assets/jianghu/mall/7096.png"
     }
    }
   ],
   "raw": {
    "name": "紫鸢锦衫",
    "class": 6,
    "id": 111,
    "icon": 7096,
    "price": 1200,
    "desc": "此锦衫裁剪考究，衣领直立，下摆飘逸。衣身白紫相间，衣襟右衽，犹如白袍之上攀附朵朵紫色鸢尾，穿上此衫为人增添一分绝世出尘之感。",
    "include": {
     "1": 7096,
     "2": 1
    }
   },
   "item": 7096,
   "quantity": 1,
   "definition": {
    "name": "紫鸢锦衫",
    "originalId": 7096,
    "category": "杂项",
    "rewardItem": true,
    "desc": "此锦衫裁剪考究，衣领直立，下摆飘逸。衣身白紫相间，衣襟右衽，犹如白袍之上攀附朵朵紫色鸢尾，穿上此衫为人增添一分绝世出尘之感。",
    "iconPath": "assets/jianghu/mall/7096.png"
   }
  },
  {
   "id": 112,
   "category": 6,
   "name": "粉绒蝶衣",
   "price": 1100,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一套粉色薄绒制成的长衫，略微素雅，上衣胸口处绣着两只若隐若现的蝴蝶翩然起舞，平添了几分生气。",
   "iconPath": "assets/jianghu/mall/7111.png",
   "rewards": [
    {
     "item": 7111,
     "quantity": 1,
     "definition": {
      "name": "粉绒蝶衣",
      "originalId": 7111,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套粉色薄绒制成的长衫，略微素雅，上衣胸口处绣着两只若隐若现的蝴蝶翩然起舞，平添了几分生气。",
      "iconPath": "assets/jianghu/mall/7111.png"
     }
    }
   ],
   "raw": {
    "name": "粉绒蝶衣",
    "class": 6,
    "id": 112,
    "icon": 7111,
    "price": 1100,
    "desc": "这是一套粉色薄绒制成的长衫，略微素雅，上衣胸口处绣着两只若隐若现的蝴蝶翩然起舞，平添了几分生气。",
    "include": {
     "1": 7111,
     "2": 1
    }
   },
   "item": 7111,
   "quantity": 1,
   "definition": {
    "name": "粉绒蝶衣",
    "originalId": 7111,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套粉色薄绒制成的长衫，略微素雅，上衣胸口处绣着两只若隐若现的蝴蝶翩然起舞，平添了几分生气。",
    "iconPath": "assets/jianghu/mall/7111.png"
   }
  },
  {
   "id": 113,
   "category": 6,
   "name": "光棍套裝",
   "price": 1100,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "(原)二師兄套裝。散發著濃烈單身氣息的套裝，我光棍我驕傲的自信令武林中人不勝唏噓。",
   "iconPath": "assets/jianghu/mall/7324.png",
   "rewards": [
    {
     "item": 7324,
     "quantity": 1,
     "definition": {
      "name": "光棍套裝",
      "originalId": 7324,
      "category": "杂项",
      "rewardItem": true,
      "desc": "(原)二師兄套裝。散發著濃烈單身氣息的套裝，我光棍我驕傲的自信令武林中人不勝唏噓。",
      "iconPath": "assets/jianghu/mall/7324.png"
     }
    }
   ],
   "raw": {
    "name": "光棍套裝",
    "class": 6,
    "id": 113,
    "icon": 7324,
    "price": 1100,
    "desc": "(原)二師兄套裝。散發著濃烈單身氣息的套裝，我光棍我驕傲的自信令武林中人不勝唏噓。",
    "include": {
     "1": 7324,
     "2": 1
    }
   },
   "item": 7324,
   "quantity": 1,
   "definition": {
    "name": "光棍套裝",
    "originalId": 7324,
    "category": "杂项",
    "rewardItem": true,
    "desc": "(原)二師兄套裝。散發著濃烈單身氣息的套裝，我光棍我驕傲的自信令武林中人不勝唏噓。",
    "iconPath": "assets/jianghu/mall/7324.png"
   }
  },
  {
   "id": 114,
   "category": 6,
   "name": "光棍面具",
   "price": 11,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "(原)二師兄面具。標誌性的光棍面具，單身狗的驕傲令人感慨，戴著它行走江湖不禁令武林中人激起憐憫之心。",
   "iconPath": "assets/jianghu/mall/7325.png",
   "rewards": [
    {
     "item": 7325,
     "quantity": 1,
     "definition": {
      "name": "光棍面具",
      "originalId": 7325,
      "category": "杂项",
      "rewardItem": true,
      "desc": "(原)二師兄面具。標誌性的光棍面具，單身狗的驕傲令人感慨，戴著它行走江湖不禁令武林中人激起憐憫之心。",
      "iconPath": "assets/jianghu/mall/7325.png"
     }
    }
   ],
   "raw": {
    "name": "光棍面具",
    "class": 6,
    "id": 114,
    "icon": 7325,
    "price": 11,
    "desc": "(原)二師兄面具。標誌性的光棍面具，單身狗的驕傲令人感慨，戴著它行走江湖不禁令武林中人激起憐憫之心。",
    "include": {
     "1": 7325,
     "2": 1
    }
   },
   "item": 7325,
   "quantity": 1,
   "definition": {
    "name": "光棍面具",
    "originalId": 7325,
    "category": "杂项",
    "rewardItem": true,
    "desc": "(原)二師兄面具。標誌性的光棍面具，單身狗的驕傲令人感慨，戴著它行走江湖不禁令武林中人激起憐憫之心。",
    "iconPath": "assets/jianghu/mall/7325.png"
   }
  },
  {
   "id": 115,
   "category": 6,
   "name": "墨玄锦衣",
   "price": 1300,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一套通体玄黑色的锦衫，腰间还附赠有一把金色匕首，配上干净利落的袖口与长长的下摆显得飒爽英姿，任是何人见到想来都会称赞一句俊逸非凡。",
   "iconPath": "assets/jianghu/mall/7113.png",
   "rewards": [
    {
     "item": 7113,
     "quantity": 1,
     "definition": {
      "name": "墨玄锦衣",
      "originalId": 7113,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套通体玄黑色的锦衫，腰间还附赠有一把金色匕首，配上干净利落的袖口与长长的下摆显得飒爽英姿，任是何人见到想来都会称赞一句俊逸非凡。",
      "iconPath": "assets/jianghu/mall/7113.png"
     }
    }
   ],
   "raw": {
    "name": "墨玄锦衣",
    "class": 6,
    "id": 115,
    "icon": 7113,
    "price": 1300,
    "desc": "这是一套通体玄黑色的锦衫，腰间还附赠有一把金色匕首，配上干净利落的袖口与长长的下摆显得飒爽英姿，任是何人见到想来都会称赞一句俊逸非凡。",
    "include": {
     "1": 7113,
     "2": 1
    }
   },
   "item": 7113,
   "quantity": 1,
   "definition": {
    "name": "墨玄锦衣",
    "originalId": 7113,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套通体玄黑色的锦衫，腰间还附赠有一把金色匕首，配上干净利落的袖口与长长的下摆显得飒爽英姿，任是何人见到想来都会称赞一句俊逸非凡。",
    "iconPath": "assets/jianghu/mall/7113.png"
   }
  },
  {
   "id": 116,
   "category": 6,
   "name": "仿.侠隐劲装",
   "price": 99,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这件衣服的来源不可考，传闻是仿制一名来自侠隐阁的女高手身穿的衣服所制，不妨碍四肢行动的设计。",
   "iconPath": "assets/jianghu/mall/7112.png",
   "rewards": [
    {
     "item": 7119,
     "quantity": 1,
     "definition": {
      "name": "仿.侠隐劲装",
      "originalId": 7119,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这件衣服的来源不可考，传闻是仿制一名来自侠隐阁的女高手身穿的衣服所制，不妨碍四肢行动的设计。",
      "iconPath": "assets/jianghu/mall/7112.png"
     }
    }
   ],
   "raw": {
    "name": "仿.侠隐劲装",
    "class": 6,
    "id": 116,
    "icon": 7112,
    "price": 99,
    "desc": "这件衣服的来源不可考，传闻是仿制一名来自侠隐阁的女高手身穿的衣服所制，不妨碍四肢行动的设计。",
    "include": {
     "1": 7119,
     "2": 1
    }
   },
   "item": 7119,
   "quantity": 1,
   "definition": {
    "name": "仿.侠隐劲装",
    "originalId": 7119,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这件衣服的来源不可考，传闻是仿制一名来自侠隐阁的女高手身穿的衣服所制，不妨碍四肢行动的设计。",
    "iconPath": "assets/jianghu/mall/7112.png"
   }
  },
  {
   "id": 117,
   "category": 6,
   "name": "霜刃袍",
   "price": 1300,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一身浅蓝色的织锦长袍，下襟与袖口上似有点点寒霜，腰间一根深色的带子紧紧地系着，颈间是保暖的雪绒，整体简洁，行走江湖亦如寒刃出鞘。",
   "iconPath": "assets/jianghu/mall/7074.png",
   "rewards": [
    {
     "item": 7074,
     "quantity": 1,
     "definition": {
      "name": "霜刃袍",
      "originalId": 7074,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一身浅蓝色的织锦长袍，下襟与袖口上似有点点寒霜，腰间一根深色的带子紧紧地系着，颈间是保暖的雪绒，整体简洁，行走江湖亦如寒刃出鞘。",
      "iconPath": "assets/jianghu/mall/7074.png"
     }
    }
   ],
   "raw": {
    "name": "霜刃袍",
    "class": 6,
    "id": 117,
    "icon": 7074,
    "price": 1300,
    "desc": "这是一身浅蓝色的织锦长袍，下襟与袖口上似有点点寒霜，腰间一根深色的带子紧紧地系着，颈间是保暖的雪绒，整体简洁，行走江湖亦如寒刃出鞘。",
    "include": {
     "1": 7074,
     "2": 1
    }
   },
   "item": 7074,
   "quantity": 1,
   "definition": {
    "name": "霜刃袍",
    "originalId": 7074,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一身浅蓝色的织锦长袍，下襟与袖口上似有点点寒霜，腰间一根深色的带子紧紧地系着，颈间是保暖的雪绒，整体简洁，行走江湖亦如寒刃出鞘。",
    "iconPath": "assets/jianghu/mall/7074.png"
   }
  },
  {
   "id": 118,
   "category": 6,
   "name": "墨赭衫",
   "price": 1200,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一套暗色的玄衫，由上好的绸缎所制，穿在身上十分轻盈灵动，非常适合出入江湖中的各色场合。",
   "iconPath": "assets/jianghu/mall/7123.png",
   "rewards": [
    {
     "item": 7123,
     "quantity": 1,
     "definition": {
      "name": "墨赭衫",
      "originalId": 7123,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套暗色的玄衫，由上好的绸缎所制，穿在身上十分轻盈灵动，非常适合出入江湖中的各色场合。",
      "iconPath": "assets/jianghu/mall/7123.png"
     }
    }
   ],
   "raw": {
    "name": "墨赭衫",
    "class": 6,
    "id": 118,
    "icon": 7123,
    "price": 1200,
    "desc": "这是一套暗色的玄衫，由上好的绸缎所制，穿在身上十分轻盈灵动，非常适合出入江湖中的各色场合。",
    "include": {
     "1": 7123,
     "2": 1
    }
   },
   "item": 7123,
   "quantity": 1,
   "definition": {
    "name": "墨赭衫",
    "originalId": 7123,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套暗色的玄衫，由上好的绸缎所制，穿在身上十分轻盈灵动，非常适合出入江湖中的各色场合。",
    "iconPath": "assets/jianghu/mall/7123.png"
   }
  },
  {
   "id": 119,
   "category": 6,
   "name": "夜鎏金",
   "price": 1300,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一件极为气派的袍子，淡白里衣，墨色外襟，加之又有红色流苏点缀，四色相融，如同夜间飞行的流萤，尽显飒爽英姿。",
   "iconPath": "assets/jianghu/mall/7131.png",
   "rewards": [
    {
     "item": 7131,
     "quantity": 1,
     "definition": {
      "name": "夜鎏金",
      "originalId": 7131,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件极为气派的袍子，淡白里衣，墨色外襟，加之又有红色流苏点缀，四色相融，如同夜间飞行的流萤，尽显飒爽英姿。",
      "iconPath": "assets/jianghu/mall/7131.png"
     }
    }
   ],
   "raw": {
    "name": "夜鎏金",
    "class": 6,
    "id": 119,
    "icon": 7131,
    "price": 1300,
    "desc": "这是一件极为气派的袍子，淡白里衣，墨色外襟，加之又有红色流苏点缀，四色相融，如同夜间飞行的流萤，尽显飒爽英姿。",
    "include": {
     "1": 7131,
     "2": 1
    }
   },
   "item": 7131,
   "quantity": 1,
   "definition": {
    "name": "夜鎏金",
    "originalId": 7131,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件极为气派的袍子，淡白里衣，墨色外襟，加之又有红色流苏点缀，四色相融，如同夜间飞行的流萤，尽显飒爽英姿。",
    "iconPath": "assets/jianghu/mall/7131.png"
   }
  },
  {
   "id": 120,
   "category": 6,
   "name": "金缕织锦衣",
   "price": 1400,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一件充满了异域风情的袍子，金边白底，光彩照人，腰间还饰有整齐的金色流苏，好似展翅的凤凰，雍容华贵。",
   "iconPath": "assets/jianghu/mall/7132.png",
   "rewards": [
    {
     "item": 7132,
     "quantity": 1,
     "definition": {
      "name": "金缕织锦衣",
      "originalId": 7132,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件充满了异域风情的袍子，金边白底，光彩照人，腰间还饰有整齐的金色流苏，好似展翅的凤凰，雍容华贵。",
      "iconPath": "assets/jianghu/mall/7132.png"
     }
    }
   ],
   "raw": {
    "name": "金缕织锦衣",
    "class": 6,
    "id": 120,
    "icon": 7132,
    "price": 1400,
    "desc": "这是一件充满了异域风情的袍子，金边白底，光彩照人，腰间还饰有整齐的金色流苏，好似展翅的凤凰，雍容华贵。",
    "include": {
     "1": 7132,
     "2": 1
    }
   },
   "item": 7132,
   "quantity": 1,
   "definition": {
    "name": "金缕织锦衣",
    "originalId": 7132,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件充满了异域风情的袍子，金边白底，光彩照人，腰间还饰有整齐的金色流苏，好似展翅的凤凰，雍容华贵。",
    "iconPath": "assets/jianghu/mall/7132.png"
   }
  },
  {
   "id": 121,
   "category": 6,
   "name": "绛红华服",
   "price": 1100,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一套穿在身上就能让人感受到热闹氛围的华服，通体红色不仅显得喜庆祥和、生生不息，据说更有着驱祟镇邪的效果。",
   "iconPath": "assets/jianghu/mall/7115.png",
   "rewards": [
    {
     "item": 7114,
     "quantity": 1,
     "definition": {
      "name": "绛红华服",
      "originalId": 7114,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套穿在身上就能让人感受到热闹氛围的华服，通体红色不仅显得喜庆祥和、生生不息，据说更有着驱祟镇邪的效果。",
      "iconPath": "assets/jianghu/mall/7115.png"
     }
    }
   ],
   "raw": {
    "name": "绛红华服",
    "class": 6,
    "id": 121,
    "icon": 7115,
    "price": 1100,
    "desc": "这是一套穿在身上就能让人感受到热闹氛围的华服，通体红色不仅显得喜庆祥和、生生不息，据说更有着驱祟镇邪的效果。",
    "include": {
     "1": 7114,
     "2": 1
    }
   },
   "item": 7114,
   "quantity": 1,
   "definition": {
    "name": "绛红华服",
    "originalId": 7114,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套穿在身上就能让人感受到热闹氛围的华服，通体红色不仅显得喜庆祥和、生生不息，据说更有着驱祟镇邪的效果。",
    "iconPath": "assets/jianghu/mall/7115.png"
   }
  },
  {
   "id": 122,
   "category": 6,
   "name": "雪绒锦服",
   "price": 1300,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一套通体雪白，点缀着明艳红色的锦服，襟前与袖口是厚厚的绒布，下摆处是金丝织绣暗纹，保暖而华贵。",
   "iconPath": "assets/jianghu/mall/7143.png",
   "rewards": [
    {
     "item": 7150,
     "quantity": 1,
     "definition": {
      "name": "雪绒锦服",
      "originalId": 7150,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套通体雪白，点缀着明艳红色的锦服，襟前与袖口是厚厚的绒布，下摆处是金丝织绣暗纹，保暖而华贵。",
      "iconPath": "assets/jianghu/mall/7143.png"
     }
    }
   ],
   "raw": {
    "name": "雪绒锦服",
    "class": 6,
    "id": 122,
    "icon": 7143,
    "price": 1300,
    "desc": "这是一套通体雪白，点缀着明艳红色的锦服，襟前与袖口是厚厚的绒布，下摆处是金丝织绣暗纹，保暖而华贵。",
    "include": {
     "1": 7150,
     "2": 1
    }
   },
   "item": 7150,
   "quantity": 1,
   "definition": {
    "name": "雪绒锦服",
    "originalId": 7150,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套通体雪白，点缀着明艳红色的锦服，襟前与袖口是厚厚的绒布，下摆处是金丝织绣暗纹，保暖而华贵。",
    "iconPath": "assets/jianghu/mall/7143.png"
   }
  },
  {
   "id": 123,
   "category": 6,
   "name": "绮云紫霞衣",
   "price": 1200,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "「开缄日映晚霞色,满幅风生秋水纹。」这是江南妙手绣娘为了仿效绮云的绚丽，特意裁制的锦衣。其色浓艳，故此玄色压其艳，佩有金器，使得衣裳殊丽中多了一分豪侠之风。",
   "iconPath": "assets/jianghu/mall/7158.png",
   "rewards": [
    {
     "item": 7158,
     "quantity": 1,
     "definition": {
      "name": "绮云紫霞衣",
      "originalId": 7158,
      "category": "杂项",
      "rewardItem": true,
      "desc": "「开缄日映晚霞色,满幅风生秋水纹。」这是江南妙手绣娘为了仿效绮云的绚丽，特意裁制的锦衣。其色浓艳，故此玄色压其艳，佩有金器，使得衣裳殊丽中多了一分豪侠之风。",
      "iconPath": "assets/jianghu/mall/7158.png"
     }
    }
   ],
   "raw": {
    "name": "绮云紫霞衣",
    "class": 6,
    "id": 123,
    "icon": 7158,
    "price": 1200,
    "desc": "「开缄日映晚霞色,满幅风生秋水纹。」这是江南妙手绣娘为了仿效绮云的绚丽，特意裁制的锦衣。其色浓艳，故此玄色压其艳，佩有金器，使得衣裳殊丽中多了一分豪侠之风。",
    "include": {
     "1": 7158,
     "2": 1
    }
   },
   "item": 7158,
   "quantity": 1,
   "definition": {
    "name": "绮云紫霞衣",
    "originalId": 7158,
    "category": "杂项",
    "rewardItem": true,
    "desc": "「开缄日映晚霞色,满幅风生秋水纹。」这是江南妙手绣娘为了仿效绮云的绚丽，特意裁制的锦衣。其色浓艳，故此玄色压其艳，佩有金器，使得衣裳殊丽中多了一分豪侠之风。",
    "iconPath": "assets/jianghu/mall/7158.png"
   }
  },
  {
   "id": 124,
   "category": 6,
   "name": "残兵套装",
   "price": 1500,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一套轻便护甲，内层以棉布保暖，外层以皮革护体，再披一方红色布帛，穿着这套护甲能使人更觉朝气蓬勃。",
   "iconPath": "assets/jianghu/mall/7154.png",
   "rewards": [
    {
     "item": 7155,
     "quantity": 1,
     "definition": {
      "name": "残兵套装",
      "originalId": 7155,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套轻便护甲，内层以棉布保暖，外层以皮革护体，再披一方红色布帛，穿着这套护甲能使人更觉朝气蓬勃。",
      "iconPath": "assets/jianghu/mall/7154.png"
     }
    }
   ],
   "raw": {
    "xianding": 1,
    "class": 6,
    "name": "残兵套装",
    "id": 124,
    "icon": 7154,
    "price": 1500,
    "desc": "这是一套轻便护甲，内层以棉布保暖，外层以皮革护体，再披一方红色布帛，穿着这套护甲能使人更觉朝气蓬勃。",
    "include": {
     "1": 7155,
     "2": 1
    }
   },
   "item": 7155,
   "quantity": 1,
   "definition": {
    "name": "残兵套装",
    "originalId": 7155,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套轻便护甲，内层以棉布保暖，外层以皮革护体，再披一方红色布帛，穿着这套护甲能使人更觉朝气蓬勃。",
    "iconPath": "assets/jianghu/mall/7154.png"
   }
  },
  {
   "id": 125,
   "category": 6,
   "name": "红鸾霞帔",
   "price": 1500,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "“桃之夭夭,灼灼其华。”以桃花染织成的红色长裙，搭配大袖纱罗衫层层压叠着，宛若桃花千层，吉祥喜庆。外披深青霞帔，绣鸾鸟云霞，寓意鸾凤和鸣，比翼双飞。",
   "iconPath": "assets/jianghu/mall/7171.png",
   "rewards": [
    {
     "item": 7171,
     "quantity": 1,
     "definition": {
      "name": "红鸾霞帔",
      "originalId": 7171,
      "category": "杂项",
      "rewardItem": true,
      "desc": "“桃之夭夭,灼灼其华。”以桃花染织成的红色长裙，搭配大袖纱罗衫层层压叠着，宛若桃花千层，吉祥喜庆。外披深青霞帔，绣鸾鸟云霞，寓意鸾凤和鸣，比翼双飞。",
      "iconPath": "assets/jianghu/mall/7171.png"
     }
    }
   ],
   "raw": {
    "xianding": 1,
    "class": 6,
    "name": "红鸾霞帔",
    "id": 125,
    "icon": 7171,
    "price": 1500,
    "desc": "“桃之夭夭,灼灼其华。”以桃花染织成的红色长裙，搭配大袖纱罗衫层层压叠着，宛若桃花千层，吉祥喜庆。外披深青霞帔，绣鸾鸟云霞，寓意鸾凤和鸣，比翼双飞。",
    "include": {
     "1": 7171,
     "2": 1
    }
   },
   "item": 7171,
   "quantity": 1,
   "definition": {
    "name": "红鸾霞帔",
    "originalId": 7171,
    "category": "杂项",
    "rewardItem": true,
    "desc": "“桃之夭夭,灼灼其华。”以桃花染织成的红色长裙，搭配大袖纱罗衫层层压叠着，宛若桃花千层，吉祥喜庆。外披深青霞帔，绣鸾鸟云霞，寓意鸾凤和鸣，比翼双飞。",
    "iconPath": "assets/jianghu/mall/7171.png"
   }
  },
  {
   "id": 126,
   "category": 6,
   "name": "织金紫绡衣",
   "price": 1400,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一套仿照西域服饰改制而成的华衣，紫绢为主，织金为辅，巧手编织的腰带用以收束腰身，展现江湖儿女的身手利落。衣摆铺以金线刺绣，举手投足之间，宛若流星烁然。",
   "iconPath": "assets/jianghu/mall/7151.png",
   "rewards": [
    {
     "item": 7151,
     "quantity": 1,
     "definition": {
      "name": "织金紫绡衣",
      "originalId": 7151,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套仿照西域服饰改制而成的华衣，紫绢为主，织金为辅，巧手编织的腰带用以收束腰身，展现江湖儿女的身手利落。衣摆铺以金线刺绣，举手投足之间，宛若流星烁然。",
      "iconPath": "assets/jianghu/mall/7151.png"
     }
    }
   ],
   "raw": {
    "name": "织金紫绡衣",
    "class": 6,
    "id": 126,
    "icon": 7151,
    "price": 1400,
    "desc": "这是一套仿照西域服饰改制而成的华衣，紫绢为主，织金为辅，巧手编织的腰带用以收束腰身，展现江湖儿女的身手利落。衣摆铺以金线刺绣，举手投足之间，宛若流星烁然。",
    "include": {
     "1": 7151,
     "2": 1
    }
   },
   "item": 7151,
   "quantity": 1,
   "definition": {
    "name": "织金紫绡衣",
    "originalId": 7151,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套仿照西域服饰改制而成的华衣，紫绢为主，织金为辅，巧手编织的腰带用以收束腰身，展现江湖儿女的身手利落。衣摆铺以金线刺绣，举手投足之间，宛若流星烁然。",
    "iconPath": "assets/jianghu/mall/7151.png"
   }
  },
  {
   "id": 127,
   "category": 6,
   "name": "云岚纱衣",
   "price": 1200,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一件绣娘巧手制成的纱裙，带有暗纹的天蓝色锦缎为里衣，外缝轻薄的纱布层层堆叠，仿若白云朵朵飘浮蓝天之中，清新自然的感觉铺面而来。",
   "iconPath": "assets/jianghu/mall/7159.png",
   "rewards": [
    {
     "item": 7159,
     "quantity": 1,
     "definition": {
      "name": "云岚纱衣",
      "originalId": 7159,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件绣娘巧手制成的纱裙，带有暗纹的天蓝色锦缎为里衣，外缝轻薄的纱布层层堆叠，仿若白云朵朵飘浮蓝天之中，清新自然的感觉扑面而来。",
      "iconPath": "assets/jianghu/mall/7159.png"
     }
    }
   ],
   "raw": {
    "name": "云岚纱衣",
    "class": 6,
    "id": 127,
    "icon": 7159,
    "price": 1200,
    "desc": "这是一件绣娘巧手制成的纱裙，带有暗纹的天蓝色锦缎为里衣，外缝轻薄的纱布层层堆叠，仿若白云朵朵飘浮蓝天之中，清新自然的感觉铺面而来。",
    "include": {
     "1": 7159,
     "2": 1
    }
   },
   "item": 7159,
   "quantity": 1,
   "definition": {
    "name": "云岚纱衣",
    "originalId": 7159,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件绣娘巧手制成的纱裙，带有暗纹的天蓝色锦缎为里衣，外缝轻薄的纱布层层堆叠，仿若白云朵朵飘浮蓝天之中，清新自然的感觉扑面而来。",
    "iconPath": "assets/jianghu/mall/7159.png"
   }
  },
  {
   "id": 128,
   "category": 6,
   "name": "墨染锦衫",
   "price": 1300,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一件极富有侠气的锦衫，灰墨相间，衣襟边上有着金边点缀，为了江湖上的侠客特别打造，尽显侠士的仗义优雅。",
   "iconPath": "assets/jianghu/mall/7135.png",
   "rewards": [
    {
     "item": 7135,
     "quantity": 1,
     "definition": {
      "name": "墨染锦衫",
      "originalId": 7135,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件极富有侠气的锦衫，灰墨相间，衣襟边上有着金边点缀，为了江湖上的侠客特别打造，尽显侠士的仗义优雅。",
      "iconPath": "assets/jianghu/mall/7135.png"
     }
    }
   ],
   "raw": {
    "name": "墨染锦衫",
    "class": 6,
    "id": 128,
    "icon": 7135,
    "price": 1300,
    "desc": "这是一件极富有侠气的锦衫，灰墨相间，衣襟边上有着金边点缀，为了江湖上的侠客特别打造，尽显侠士的仗义优雅。",
    "include": {
     "1": 7135,
     "2": 1
    }
   },
   "item": 7135,
   "quantity": 1,
   "definition": {
    "name": "墨染锦衫",
    "originalId": 7135,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件极富有侠气的锦衫，灰墨相间，衣襟边上有着金边点缀，为了江湖上的侠客特别打造，尽显侠士的仗义优雅。",
    "iconPath": "assets/jianghu/mall/7135.png"
   }
  },
  {
   "id": 129,
   "category": 6,
   "name": "焰阳缎袍",
   "price": 1500,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一套来自雪山深远处的精美华服，厚实的牦牛皮覆上缎面，外罩毛皮缝制的带绒外襟，下摆上绣着如同阳焰般火热的纹饰，雍容华贵又令人顿生暖意。",
   "iconPath": "assets/jianghu/mall/7179.png",
   "rewards": [
    {
     "item": 7179,
     "quantity": 1,
     "definition": {
      "name": "焰阳缎袍",
      "originalId": 7179,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套来自雪山深远处的精美华服，厚实的牦牛皮覆上缎面，外罩毛皮缝制的带绒外襟，下摆上绣着如同阳焰般火热的纹饰，雍容华贵又令人顿生暖意。",
      "iconPath": "assets/jianghu/mall/7179.png"
     }
    }
   ],
   "raw": {
    "name": "焰阳缎袍",
    "class": 6,
    "id": 129,
    "icon": 7179,
    "price": 1500,
    "desc": "这是一套来自雪山深远处的精美华服，厚实的牦牛皮覆上缎面，外罩毛皮缝制的带绒外襟，下摆上绣着如同阳焰般火热的纹饰，雍容华贵又令人顿生暖意。",
    "include": {
     "1": 7179,
     "2": 1
    }
   },
   "item": 7179,
   "quantity": 1,
   "definition": {
    "name": "焰阳缎袍",
    "originalId": 7179,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套来自雪山深远处的精美华服，厚实的牦牛皮覆上缎面，外罩毛皮缝制的带绒外襟，下摆上绣着如同阳焰般火热的纹饰，雍容华贵又令人顿生暖意。",
    "iconPath": "assets/jianghu/mall/7179.png"
   }
  },
  {
   "id": 130,
   "category": 6,
   "name": "春华莺歌",
   "price": 1500,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "「浣纱弄碧水，自与清波闲。」这是一条来自江南织造坊的素色纱衣，以白纱为底，缀金丝飞花，如同一缕独属于暮春的清香。",
   "iconPath": "assets/jianghu/mall/7181.png",
   "rewards": [
    {
     "item": 7181,
     "quantity": 1,
     "definition": {
      "name": "春华莺歌",
      "originalId": 7181,
      "category": "杂项",
      "rewardItem": true,
      "desc": "「浣纱弄碧水，自与清波闲。」这是一条来自江南织造坊的素色纱衣，以白纱为底，缀金丝飞花，如同一缕独属于暮春的清香。",
      "iconPath": "assets/jianghu/mall/7181.png"
     }
    }
   ],
   "raw": {
    "name": "春华莺歌",
    "class": 6,
    "id": 130,
    "icon": 7181,
    "price": 1500,
    "desc": "「浣纱弄碧水，自与清波闲。」这是一条来自江南织造坊的素色纱衣，以白纱为底，缀金丝飞花，如同一缕独属于暮春的清香。",
    "include": {
     "1": 7181,
     "2": 1
    }
   },
   "item": 7181,
   "quantity": 1,
   "definition": {
    "name": "春华莺歌",
    "originalId": 7181,
    "category": "杂项",
    "rewardItem": true,
    "desc": "「浣纱弄碧水，自与清波闲。」这是一条来自江南织造坊的素色纱衣，以白纱为底，缀金丝飞花，如同一缕独属于暮春的清香。",
    "iconPath": "assets/jianghu/mall/7181.png"
   }
  },
  {
   "id": 131,
   "category": 6,
   "name": "梦千年",
   "price": 1300,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "一朝所愿，刹那千年。这是一件为七夕佳节特制的华服。整衣以轻薄柔软的绸缎为底，辅以赤霞绸缎点缀腰间，更显佳人风姿绰约。淡墨外衫入手微凉，如同夏夜中的那一缕情思，润人心脾。",
   "iconPath": "assets/jianghu/mall/7192.png",
   "rewards": [
    {
     "item": 7192,
     "quantity": 1,
     "definition": {
      "name": "梦千年",
      "originalId": 7192,
      "category": "杂项",
      "rewardItem": true,
      "desc": "一朝所愿，刹那千年。这是一件为七夕佳节特制的华服。整衣以轻薄柔软的绸缎为底，辅以赤霞绸缎点缀腰间，更显佳人风姿绰约。淡墨外衫入手微凉，如同夏夜中的那一缕情思，润人心脾。",
      "iconPath": "assets/jianghu/mall/7192.png"
     }
    }
   ],
   "raw": {
    "xianding": 1,
    "class": 6,
    "name": "梦千年",
    "id": 131,
    "icon": 7192,
    "price": 1300,
    "desc": "一朝所愿，刹那千年。这是一件为七夕佳节特制的华服。整衣以轻薄柔软的绸缎为底，辅以赤霞绸缎点缀腰间，更显佳人风姿绰约。淡墨外衫入手微凉，如同夏夜中的那一缕情思，润人心脾。",
    "include": {
     "1": 7192,
     "2": 1
    }
   },
   "item": 7192,
   "quantity": 1,
   "definition": {
    "name": "梦千年",
    "originalId": 7192,
    "category": "杂项",
    "rewardItem": true,
    "desc": "一朝所愿，刹那千年。这是一件为七夕佳节特制的华服。整衣以轻薄柔软的绸缎为底，辅以赤霞绸缎点缀腰间，更显佳人风姿绰约。淡墨外衫入手微凉，如同夏夜中的那一缕情思，润人心脾。",
    "iconPath": "assets/jianghu/mall/7192.png"
   }
  },
  {
   "id": 132,
   "category": 6,
   "name": "秋霜夜锦",
   "price": 1400,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "此衫堪称典雅之极，以玄黑为底，映衬金黄枫叶之纹，犹如一袭秋夜星光。其中长衫修身，袖口微敞，恰到好处地展现了含蓄而不失凌厉之气。",
   "iconPath": "assets/jianghu/mall/7198.png",
   "rewards": [
    {
     "item": 7198,
     "quantity": 1,
     "definition": {
      "name": "秋霜夜锦",
      "originalId": 7198,
      "category": "杂项",
      "rewardItem": true,
      "desc": "此衫堪称典雅之极，以玄黑为底，映衬金黄枫叶之纹，犹如一袭秋夜星光。其中长衫修身，袖口微敞，恰到好处地展现了含蓄而不失凌厉之气。",
      "iconPath": "assets/jianghu/mall/7198.png"
     }
    }
   ],
   "raw": {
    "name": "秋霜夜锦",
    "class": 6,
    "id": 132,
    "icon": 7198,
    "price": 1400,
    "desc": "此衫堪称典雅之极，以玄黑为底，映衬金黄枫叶之纹，犹如一袭秋夜星光。其中长衫修身，袖口微敞，恰到好处地展现了含蓄而不失凌厉之气。",
    "include": {
     "1": 7198,
     "2": 1
    }
   },
   "item": 7198,
   "quantity": 1,
   "definition": {
    "name": "秋霜夜锦",
    "originalId": 7198,
    "category": "杂项",
    "rewardItem": true,
    "desc": "此衫堪称典雅之极，以玄黑为底，映衬金黄枫叶之纹，犹如一袭秋夜星光。其中长衫修身，袖口微敞，恰到好处地展现了含蓄而不失凌厉之气。",
    "iconPath": "assets/jianghu/mall/7198.png"
   }
  },
  {
   "id": 133,
   "category": 6,
   "name": "翠羽春晖",
   "price": 1300,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "此衫以碧绿为底，嫩彩与珍珠白点缀，如新芽交织晨曦。衣身点缀羽毛与新叶、花蕾纹样，袖摆缀翠绿流纱，随风摇曳时灵动非凡、清新雅致。",
   "iconPath": "assets/jianghu/mall/7199.png",
   "rewards": [
    {
     "item": 7199,
     "quantity": 1,
     "definition": {
      "name": "翠羽春晖",
      "originalId": 7199,
      "category": "杂项",
      "rewardItem": true,
      "desc": "此衫以碧绿为底，嫩彩与珍珠白点缀，如新芽交织晨曦。衣身点缀羽毛与新叶、花蕾纹样，袖摆缀翠绿流纱，随风摇曳时灵动非凡、清新雅致。",
      "iconPath": "assets/jianghu/mall/7199.png"
     }
    }
   ],
   "raw": {
    "name": "翠羽春晖",
    "class": 6,
    "id": 133,
    "icon": 7199,
    "price": 1300,
    "desc": "此衫以碧绿为底，嫩彩与珍珠白点缀，如新芽交织晨曦。衣身点缀羽毛与新叶、花蕾纹样，袖摆缀翠绿流纱，随风摇曳时灵动非凡、清新雅致。",
    "include": {
     "1": 7199,
     "2": 1
    }
   },
   "item": 7199,
   "quantity": 1,
   "definition": {
    "name": "翠羽春晖",
    "originalId": 7199,
    "category": "杂项",
    "rewardItem": true,
    "desc": "此衫以碧绿为底，嫩彩与珍珠白点缀，如新芽交织晨曦。衣身点缀羽毛与新叶、花蕾纹样，袖摆缀翠绿流纱，随风摇曳时灵动非凡、清新雅致。",
    "iconPath": "assets/jianghu/mall/7199.png"
   }
  },
  {
   "id": 134,
   "category": 6,
   "name": "绯绡云衣",
   "price": 1200,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "此衣裳粉若初绯，薄如轻绡，腰间一缕天青，垂下红丝点点。其面料清透，夏日穿之，凉意沁骨，行走间自有风生水起；衣摆微动，宛若云中轻仙步下凡尘。",
   "iconPath": "assets/jianghu/mall/7509.png",
   "rewards": [
    {
     "item": 7509,
     "quantity": 1,
     "definition": {
      "name": "绯绡云衣",
      "originalId": 7509,
      "category": "杂项",
      "rewardItem": true,
      "desc": "此衣裳粉若初绯，薄如轻绡，腰间一缕天青，垂下红丝点点。其面料清透，夏日穿之，凉意沁骨，行走间自有风生水起；衣摆微动，宛若云中轻仙步下凡尘。",
      "iconPath": "assets/jianghu/mall/7509.png"
     }
    }
   ],
   "raw": {
    "name": "绯绡云衣",
    "class": 6,
    "id": 134,
    "icon": 7509,
    "price": 1200,
    "desc": "此衣裳粉若初绯，薄如轻绡，腰间一缕天青，垂下红丝点点。其面料清透，夏日穿之，凉意沁骨，行走间自有风生水起；衣摆微动，宛若云中轻仙步下凡尘。",
    "include": {
     "1": 7509,
     "2": 1
    }
   },
   "item": 7509,
   "quantity": 1,
   "definition": {
    "name": "绯绡云衣",
    "originalId": 7509,
    "category": "杂项",
    "rewardItem": true,
    "desc": "此衣裳粉若初绯，薄如轻绡，腰间一缕天青，垂下红丝点点。其面料清透，夏日穿之，凉意沁骨，行走间自有风生水起；衣摆微动，宛若云中轻仙步下凡尘。",
    "iconPath": "assets/jianghu/mall/7509.png"
   }
  },
  {
   "id": 135,
   "category": 6,
   "name": "鹊羽衔月裳",
   "price": 1500,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "「鹊辞穿线月，人间望玉钩。」绣娘选红缎为衣，玄缎为裳，缎面以银丝织出喜鹊穿月的吉祥绣图，腰间束有串珠腰带，袖口、衣摆镶有玉石闪烁夺目，如同漫天流霞点缀衣裳之间。",
   "iconPath": "assets/jianghu/mall/7515.png",
   "rewards": [
    {
     "item": 7515,
     "quantity": 1,
     "definition": {
      "name": "鹊羽衔月裳",
      "originalId": 7515,
      "category": "杂项",
      "rewardItem": true,
      "desc": "「鹊辞穿线月，人间望玉钩。」绣娘选红缎为衣，玄缎为裳，缎面以银丝织出喜鹊穿月的吉祥绣图，腰间束有串珠腰带，袖口、衣摆镶有玉石闪烁夺目，如同漫天流霞点缀衣裳之间。",
      "iconPath": "assets/jianghu/mall/7515.png"
     }
    }
   ],
   "raw": {
    "xianding": 1,
    "class": 6,
    "name": "鹊羽衔月裳",
    "id": 135,
    "icon": 7515,
    "price": 1500,
    "desc": "「鹊辞穿线月，人间望玉钩。」绣娘选红缎为衣，玄缎为裳，缎面以银丝织出喜鹊穿月的吉祥绣图，腰间束有串珠腰带，袖口、衣摆镶有玉石闪烁夺目，如同漫天流霞点缀衣裳之间。",
    "include": {
     "1": 7515,
     "2": 1
    }
   },
   "item": 7515,
   "quantity": 1,
   "definition": {
    "name": "鹊羽衔月裳",
    "originalId": 7515,
    "category": "杂项",
    "rewardItem": true,
    "desc": "「鹊辞穿线月，人间望玉钩。」绣娘选红缎为衣，玄缎为裳，缎面以银丝织出喜鹊穿月的吉祥绣图，腰间束有串珠腰带，袖口、衣摆镶有玉石闪烁夺目，如同漫天流霞点缀衣裳之间。",
    "iconPath": "assets/jianghu/mall/7515.png"
   }
  },
  {
   "id": 136,
   "category": 6,
   "name": "疏影墨岚",
   "price": 1400,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "此衣素白如雪，边饰以玄墨，金线隐隐流光。下摆花纹若墨入清泉，层层晕开，宛如远山叠影。行走间衣角微荡，似风起岚生，气韵清远，静中如有山水之势。",
   "iconPath": "assets/jianghu/mall/7520.png",
   "rewards": [
    {
     "item": 7520,
     "quantity": 1,
     "definition": {
      "name": "疏影墨岚",
      "originalId": 7520,
      "category": "杂项",
      "rewardItem": true,
      "desc": "此衣素白如雪，边饰以玄墨，金线隐隐流光。下摆花纹若墨入清泉，层层晕开，宛如远山叠影。行走间衣角微荡，似风起岚生，气韵清远，静中如有山水之势。",
      "iconPath": "assets/jianghu/mall/7520.png"
     }
    }
   ],
   "raw": {
    "name": "疏影墨岚",
    "class": 6,
    "id": 136,
    "icon": 7520,
    "price": 1400,
    "desc": "此衣素白如雪，边饰以玄墨，金线隐隐流光。下摆花纹若墨入清泉，层层晕开，宛如远山叠影。行走间衣角微荡，似风起岚生，气韵清远，静中如有山水之势。",
    "include": {
     "1": 7520,
     "2": 1
    }
   },
   "item": 7520,
   "quantity": 1,
   "definition": {
    "name": "疏影墨岚",
    "originalId": 7520,
    "category": "杂项",
    "rewardItem": true,
    "desc": "此衣素白如雪，边饰以玄墨，金线隐隐流光。下摆花纹若墨入清泉，层层晕开，宛如远山叠影。行走间衣角微荡，似风起岚生，气韵清远，静中如有山水之势。",
    "iconPath": "assets/jianghu/mall/7520.png"
   }
  },
  {
   "id": 137,
   "category": 6,
   "name": "星辰幻夜",
   "price": 1500,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一套巧夺天工的衣袍，以不同层次叠染出来的轻容纱，配以金线绣出星宿纹饰，层层堆叠出星空般变幻无穷的衣摆，举手投足间如同群星闪烁，璀璨夺目。",
   "iconPath": "assets/jianghu/mall/7523.png",
   "rewards": [
    {
     "item": 7523,
     "quantity": 1,
     "definition": {
      "name": "星辰幻夜",
      "originalId": 7523,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套巧夺天工的衣袍，以不同层次叠染出来的轻容纱，配以金线绣出星宿纹饰，层层堆叠出星空般变幻无穷的衣摆，举手投足间如同群星闪烁，璀璨夺目。",
      "iconPath": "assets/jianghu/mall/7523.png"
     }
    }
   ],
   "raw": {
    "name": "星辰幻夜",
    "class": 6,
    "id": 137,
    "icon": 7523,
    "price": 1500,
    "desc": "这是一套巧夺天工的衣袍，以不同层次叠染出来的轻容纱，配以金线绣出星宿纹饰，层层堆叠出星空般变幻无穷的衣摆，举手投足间如同群星闪烁，璀璨夺目。",
    "include": {
     "1": 7523,
     "2": 1
    }
   },
   "item": 7523,
   "quantity": 1,
   "definition": {
    "name": "星辰幻夜",
    "originalId": 7523,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套巧夺天工的衣袍，以不同层次叠染出来的轻容纱，配以金线绣出星宿纹饰，层层堆叠出星空般变幻无穷的衣摆，举手投足间如同群星闪烁，璀璨夺目。",
    "iconPath": "assets/jianghu/mall/7523.png"
   }
  },
  {
   "id": 138,
   "category": 6,
   "name": "夏荷锦衫",
   "price": 1300,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一件浅碧色的锦衫，清丽的配色宛如一幅清泉流响的画卷，而增加的荷花装饰，更是成为这幅画卷的点睛之笔，在炎炎夏日带来一丝清凉。",
   "iconPath": "assets/jianghu/mall/7535.png",
   "rewards": [
    {
     "item": 7535,
     "quantity": 1,
     "definition": {
      "name": "夏荷锦衫",
      "originalId": 7535,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件浅碧色的锦衫，清丽的配色宛如一幅清泉流响的画卷，而增加的荷花装饰，更是成为这幅画卷的点睛之笔，在炎炎夏日带来一丝清凉。",
      "iconPath": "assets/jianghu/mall/7535.png"
     }
    }
   ],
   "raw": {
    "name": "夏荷锦衫",
    "class": 6,
    "id": 138,
    "icon": 7535,
    "price": 1300,
    "desc": "这是一件浅碧色的锦衫，清丽的配色宛如一幅清泉流响的画卷，而增加的荷花装饰，更是成为这幅画卷的点睛之笔，在炎炎夏日带来一丝清凉。",
    "include": {
     "1": 7535,
     "2": 1
    }
   },
   "item": 7535,
   "quantity": 1,
   "definition": {
    "name": "夏荷锦衫",
    "originalId": 7535,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件浅碧色的锦衫，清丽的配色宛如一幅清泉流响的画卷，而增加的荷花装饰，更是成为这幅画卷的点睛之笔，在炎炎夏日带来一丝清凉。",
    "iconPath": "assets/jianghu/mall/7535.png"
   }
  },
  {
   "id": 139,
   "category": 6,
   "name": "霜野裘袍",
   "price": 1300,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一套江湖侠客用于遮风御寒的皮裘。踏野夜行时衣摆猎猎，拢袖时能暖一身霜寒。无论是秋尽霜重，抑或关山风冷，踏遍山河万里，这一身行头依然是旧而不破，拙中藏锋，如侠气长存。",
   "iconPath": "assets/jianghu/mall/7541.png",
   "rewards": [
    {
     "item": 7541,
     "quantity": 1,
     "definition": {
      "name": "霜野裘袍",
      "originalId": 7541,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套江湖侠客用于遮风御寒的皮裘。踏野夜行时衣摆猎猎，拢袖时能暖一身霜寒。无论是秋尽霜重，抑或关山风冷，踏遍山河万里，这一身行头依然是旧而不破，拙中藏锋，如侠气长存。",
      "iconPath": "assets/jianghu/mall/7541.png"
     }
    }
   ],
   "raw": {
    "name": "霜野裘袍",
    "class": 6,
    "id": 139,
    "icon": 7541,
    "price": 1300,
    "desc": "这是一套江湖侠客用于遮风御寒的皮裘。踏野夜行时衣摆猎猎，拢袖时能暖一身霜寒。无论是秋尽霜重，抑或关山风冷，踏遍山河万里，这一身行头依然是旧而不破，拙中藏锋，如侠气长存。",
    "include": {
     "1": 7541,
     "2": 1
    }
   },
   "item": 7541,
   "quantity": 1,
   "definition": {
    "name": "霜野裘袍",
    "originalId": 7541,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套江湖侠客用于遮风御寒的皮裘。踏野夜行时衣摆猎猎，拢袖时能暖一身霜寒。无论是秋尽霜重，抑或关山风冷，踏遍山河万里，这一身行头依然是旧而不破，拙中藏锋，如侠气长存。",
    "iconPath": "assets/jianghu/mall/7541.png"
   }
  },
  {
   "id": 150,
   "category": 7,
   "name": "商昊乾",
   "price": 3000,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "伙伴邀请凭证",
   "iconPath": "assets/jianghu/mall/partner-10031.png",
   "rewards": [
    {
     "item": 10031,
     "quantity": 1,
     "definition": {
      "name": "商昊乾·邀请凭证",
      "originalId": 10031,
      "category": "杂项",
      "rewardItem": true,
      "desc": "商昊乾·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10031.png"
     }
    }
   ],
   "raw": {
    "name": "商昊乾",
    "class": 7,
    "id": 150,
    "price": 3000,
    "include": {
     "1": 10031,
     "2": 7064
    }
   },
   "item": 10031,
   "quantity": 1,
   "definition": {
    "name": "商昊乾·邀请凭证",
    "originalId": 10031,
    "category": "杂项",
    "rewardItem": true,
    "desc": "商昊乾·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10031.png"
   }
  },
  {
   "id": 151,
   "category": 7,
   "name": "月蓉",
   "price": 3000,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "伙伴邀请凭证",
   "iconPath": "assets/jianghu/mall/partner-10029.png",
   "rewards": [
    {
     "item": 10029,
     "quantity": 1,
     "definition": {
      "name": "月蓉·邀请凭证",
      "originalId": 10029,
      "category": "杂项",
      "rewardItem": true,
      "desc": "月蓉·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10029.png"
     }
    }
   ],
   "raw": {
    "name": "月蓉",
    "class": 7,
    "id": 151,
    "price": 3000,
    "include": {
     "1": 10029,
     "2": 7062,
     "3": 7239
    }
   },
   "item": 10029,
   "quantity": 1,
   "definition": {
    "name": "月蓉·邀请凭证",
    "originalId": 10029,
    "category": "杂项",
    "rewardItem": true,
    "desc": "月蓉·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10029.png"
   }
  },
  {
   "id": 152,
   "category": 7,
   "name": "李一尘",
   "price": 2000,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "伙伴邀请凭证",
   "iconPath": "assets/jianghu/mall/partner-10030.png",
   "rewards": [
    {
     "item": 10030,
     "quantity": 1,
     "definition": {
      "name": "李一尘·邀请凭证",
      "originalId": 10030,
      "category": "杂项",
      "rewardItem": true,
      "desc": "李一尘·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10030.png"
     }
    }
   ],
   "raw": {
    "name": "李一尘",
    "class": 7,
    "id": 152,
    "price": 2000,
    "include": {
     "1": 10030,
     "2": 7063
    }
   },
   "item": 10030,
   "quantity": 1,
   "definition": {
    "name": "李一尘·邀请凭证",
    "originalId": 10030,
    "category": "杂项",
    "rewardItem": true,
    "desc": "李一尘·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10030.png"
   }
  },
  {
   "id": 153,
   "category": 7,
   "name": "秦无双",
   "price": 1800,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "伙伴邀请凭证",
   "iconPath": "assets/jianghu/mall/partner-10032.png",
   "rewards": [
    {
     "item": 10032,
     "quantity": 1,
     "definition": {
      "name": "秦无双·邀请凭证",
      "originalId": 10032,
      "category": "杂项",
      "rewardItem": true,
      "desc": "秦无双·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10032.png"
     }
    }
   ],
   "raw": {
    "name": "秦无双",
    "class": 7,
    "id": 153,
    "price": 1800,
    "include": {
     "1": 10032,
     "2": 7065
    }
   },
   "item": 10032,
   "quantity": 1,
   "definition": {
    "name": "秦无双·邀请凭证",
    "originalId": 10032,
    "category": "杂项",
    "rewardItem": true,
    "desc": "秦无双·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10032.png"
   }
  },
  {
   "id": 154,
   "category": 7,
   "name": "凌烟",
   "price": 2500,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "伙伴邀请凭证",
   "iconPath": "assets/jianghu/mall/partner-10034.png",
   "rewards": [
    {
     "item": 10034,
     "quantity": 1,
     "definition": {
      "name": "凌烟·邀请凭证",
      "originalId": 10034,
      "category": "杂项",
      "rewardItem": true,
      "desc": "凌烟·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10034.png"
     }
    }
   ],
   "raw": {
    "name": "凌烟",
    "class": 7,
    "id": 154,
    "price": 2500,
    "include": {
     "1": 10034,
     "2": 7067
    }
   },
   "item": 10034,
   "quantity": 1,
   "definition": {
    "name": "凌烟·邀请凭证",
    "originalId": 10034,
    "category": "杂项",
    "rewardItem": true,
    "desc": "凌烟·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10034.png"
   }
  },
  {
   "id": 155,
   "category": 7,
   "name": "杨延轩",
   "price": 2200,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "伙伴邀请凭证",
   "iconPath": "assets/jianghu/mall/partner-10038.png",
   "rewards": [
    {
     "item": 10038,
     "quantity": 1,
     "definition": {
      "name": "杨延轩·邀请凭证",
      "originalId": 10038,
      "category": "杂项",
      "rewardItem": true,
      "desc": "杨延轩·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10038.png"
     }
    }
   ],
   "raw": {
    "name": "杨延轩",
    "class": 7,
    "id": 155,
    "price": 2200,
    "include": {
     "1": 10038,
     "2": 7071
    }
   },
   "item": 10038,
   "quantity": 1,
   "definition": {
    "name": "杨延轩·邀请凭证",
    "originalId": 10038,
    "category": "杂项",
    "rewardItem": true,
    "desc": "杨延轩·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10038.png"
   }
  },
  {
   "id": 156,
   "category": 7,
   "name": "巫灵儿",
   "price": 2800,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "伙伴邀请凭证",
   "iconPath": "assets/jianghu/mall/partner-10042.png",
   "rewards": [
    {
     "item": 10042,
     "quantity": 1,
     "definition": {
      "name": "巫灵儿·邀请凭证",
      "originalId": 10042,
      "category": "杂项",
      "rewardItem": true,
      "desc": "巫灵儿·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10042.png"
     }
    }
   ],
   "raw": {
    "name": "巫灵儿",
    "class": 7,
    "id": 156,
    "price": 2800,
    "include": {
     "1": 10042,
     "2": 7084,
     "3": 7240,
     "4": 6643
    }
   },
   "item": 10042,
   "quantity": 1,
   "definition": {
    "name": "巫灵儿·邀请凭证",
    "originalId": 10042,
    "category": "杂项",
    "rewardItem": true,
    "desc": "巫灵儿·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10042.png"
   }
  },
  {
   "id": 157,
   "category": 7,
   "name": "火工老僧",
   "price": 2800,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "伙伴邀请凭证",
   "iconPath": "assets/jianghu/mall/partner-10044.png",
   "rewards": [
    {
     "item": 10044,
     "quantity": 1,
     "definition": {
      "name": "火工老僧·邀请凭证",
      "originalId": 10044,
      "category": "杂项",
      "rewardItem": true,
      "desc": "火工老僧·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10044.png"
     }
    }
   ],
   "raw": {
    "name": "火工老僧",
    "class": 7,
    "id": 157,
    "price": 2800,
    "include": {
     "1": 10044,
     "2": 7093,
     "3": 7288
    }
   },
   "item": 10044,
   "quantity": 1,
   "definition": {
    "name": "火工老僧·邀请凭证",
    "originalId": 10044,
    "category": "杂项",
    "rewardItem": true,
    "desc": "火工老僧·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10044.png"
   }
  },
  {
   "id": 158,
   "category": 7,
   "name": "丐武圣",
   "price": 2500,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "伙伴邀请凭证",
   "iconPath": "assets/jianghu/mall/partner-10045.png",
   "rewards": [
    {
     "item": 10045,
     "quantity": 1,
     "definition": {
      "name": "丐武圣·邀请凭证",
      "originalId": 10045,
      "category": "杂项",
      "rewardItem": true,
      "desc": "丐武圣·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10045.png"
     }
    }
   ],
   "raw": {
    "name": "丐武圣",
    "class": 7,
    "price": 2500,
    "id": 158,
    "limit": "buyshop_2240",
    "include": {
     "1": 10045,
     "2": 7098
    }
   },
   "item": 10045,
   "quantity": 1,
   "definition": {
    "name": "丐武圣·邀请凭证",
    "originalId": 10045,
    "category": "杂项",
    "rewardItem": true,
    "desc": "丐武圣·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10045.png"
   }
  },
  {
   "id": 159,
   "category": 7,
   "name": "萧佩吟",
   "price": 2800,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "伙伴邀请凭证",
   "iconPath": "assets/jianghu/mall/partner-10046.png",
   "rewards": [
    {
     "item": 10046,
     "quantity": 1,
     "definition": {
      "name": "萧佩吟·邀请凭证",
      "originalId": 10046,
      "category": "杂项",
      "rewardItem": true,
      "desc": "萧佩吟·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10046.png"
     }
    }
   ],
   "raw": {
    "name": "萧佩吟",
    "class": 7,
    "id": 159,
    "price": 2800,
    "include": {
     "1": 10046,
     "2": 7099,
     "3": 7289
    }
   },
   "item": 10046,
   "quantity": 1,
   "definition": {
    "name": "萧佩吟·邀请凭证",
    "originalId": 10046,
    "category": "杂项",
    "rewardItem": true,
    "desc": "萧佩吟·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10046.png"
   }
  },
  {
   "id": 160,
   "category": 7,
   "name": "净",
   "price": 3000,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "伙伴邀请凭证",
   "iconPath": "assets/jianghu/mall/partner-10047.png",
   "rewards": [
    {
     "item": 10047,
     "quantity": 1,
     "definition": {
      "name": "净·邀请凭证",
      "originalId": 10047,
      "category": "杂项",
      "rewardItem": true,
      "desc": "净·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10047.png"
     }
    }
   ],
   "raw": {
    "xianding": 1,
    "class": 7,
    "name": "净",
    "id": 160,
    "price": 3000,
    "include": {
     "1": 10047,
     "2": 7112,
     "3": 7293
    }
   },
   "item": 10047,
   "quantity": 1,
   "definition": {
    "name": "净·邀请凭证",
    "originalId": 10047,
    "category": "杂项",
    "rewardItem": true,
    "desc": "净·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10047.png"
   }
  },
  {
   "id": 161,
   "category": 7,
   "name": "杜月寒",
   "price": 2000,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "伙伴邀请凭证",
   "iconPath": "assets/jianghu/mall/partner-10048.png",
   "rewards": [
    {
     "item": 10048,
     "quantity": 1,
     "definition": {
      "name": "杜月寒·邀请凭证",
      "originalId": 10048,
      "category": "杂项",
      "rewardItem": true,
      "desc": "杜月寒·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10048.png"
     }
    }
   ],
   "raw": {
    "name": "杜月寒",
    "class": 7,
    "id": 161,
    "price": 2000,
    "include": {
     "1": 10048,
     "2": 7118
    }
   },
   "item": 10048,
   "quantity": 1,
   "definition": {
    "name": "杜月寒·邀请凭证",
    "originalId": 10048,
    "category": "杂项",
    "rewardItem": true,
    "desc": "杜月寒·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10048.png"
   }
  },
  {
   "id": 170,
   "category": 7,
   "name": "拜妮娜",
   "price": 3000,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "限定伙伴，需参与专属活动获取",
   "iconPath": "assets/jianghu/mall/partner-10028.png",
   "rewards": [
    {
     "item": 10028,
     "quantity": 1,
     "definition": {
      "name": "拜妮娜·邀请凭证",
      "originalId": 10028,
      "category": "杂项",
      "rewardItem": true,
      "desc": "拜妮娜·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10028.png"
     }
    }
   ],
   "raw": {
    "xianding": 2,
    "class": 7,
    "cs": -1,
    "id": 170,
    "name": "拜妮娜",
    "price": 3000,
    "origin_desc": "限定伙伴，需参与专属活动获取",
    "include": {
     "1": 10028,
     "2": 7140
    }
   },
   "item": 10028,
   "quantity": 1,
   "definition": {
    "name": "拜妮娜·邀请凭证",
    "originalId": 10028,
    "category": "杂项",
    "rewardItem": true,
    "desc": "拜妮娜·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10028.png"
   }
  },
  {
   "id": 171,
   "category": 7,
   "name": "南知意",
   "price": 2200,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "限定伙伴，需参与专属活动获取",
   "iconPath": "assets/jianghu/mall/partner-10052.png",
   "rewards": [
    {
     "item": 10052,
     "quantity": 1,
     "definition": {
      "name": "南知意·邀请凭证",
      "originalId": 10052,
      "category": "杂项",
      "rewardItem": true,
      "desc": "南知意·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10052.png"
     }
    }
   ],
   "raw": {
    "xianding": 2,
    "class": 7,
    "cs": -1,
    "id": 171,
    "name": "南知意",
    "price": 2200,
    "origin_desc": "限定伙伴，需参与专属活动获取",
    "include": {
     "1": 10052,
     "2": 7148
    }
   },
   "item": 10052,
   "quantity": 1,
   "definition": {
    "name": "南知意·邀请凭证",
    "originalId": 10052,
    "category": "杂项",
    "rewardItem": true,
    "desc": "南知意·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10052.png"
   }
  },
  {
   "id": 172,
   "category": 7,
   "name": "桃花",
   "price": 3000,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "限定伙伴，需参与专属活动获取",
   "iconPath": "assets/jianghu/mall/partner-10041.png",
   "rewards": [
    {
     "item": 10041,
     "quantity": 1,
     "definition": {
      "name": "桃花·邀请凭证",
      "originalId": 10041,
      "category": "杂项",
      "rewardItem": true,
      "desc": "桃花·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10041.png"
     }
    }
   ],
   "raw": {
    "xianding": 2,
    "class": 7,
    "cs": -1,
    "id": 172,
    "name": "桃花",
    "price": 3000,
    "origin_desc": "限定伙伴，需参与专属活动获取",
    "include": {
     "1": 10041,
     "2": 7080,
     "3": 7238
    }
   },
   "item": 10041,
   "quantity": 1,
   "definition": {
    "name": "桃花·邀请凭证",
    "originalId": 10041,
    "category": "杂项",
    "rewardItem": true,
    "desc": "桃花·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10041.png"
   }
  },
  {
   "id": 173,
   "category": 7,
   "name": "薛龙城",
   "price": 3000,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "江湖伙伴，需购买【黑檀佛珠】，完成任务后获取",
   "iconPath": "assets/jianghu/mall/partner-10050.png",
   "rewards": [
    {
     "item": 10050,
     "quantity": 1,
     "definition": {
      "name": "薛龙城·邀请凭证",
      "originalId": 10050,
      "category": "杂项",
      "rewardItem": true,
      "desc": "薛龙城·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10050.png"
     }
    }
   ],
   "raw": {
    "xianding": 4,
    "class": 7,
    "cs": -1,
    "id": 173,
    "name": "薛龙城",
    "price": 3000,
    "origin_desc": "江湖伙伴，需购买【黑檀佛珠】，完成任务后获取",
    "include": {
     "1": 10050,
     "2": 7127,
     "3": 7253
    }
   },
   "item": 10050,
   "quantity": 1,
   "definition": {
    "name": "薛龙城·邀请凭证",
    "originalId": 10050,
    "category": "杂项",
    "rewardItem": true,
    "desc": "薛龙城·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10050.png"
   }
  },
  {
   "id": 174,
   "category": 7,
   "name": "司徒宇",
   "price": 2200,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "江湖伙伴，需购买【骨雕玉坠】，完成任务后获取",
   "iconPath": "assets/jianghu/mall/partner-10056.png",
   "rewards": [
    {
     "item": 10056,
     "quantity": 1,
     "definition": {
      "name": "司徒宇·邀请凭证",
      "originalId": 10056,
      "category": "杂项",
      "rewardItem": true,
      "desc": "司徒宇·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10056.png"
     }
    }
   ],
   "raw": {
    "xianding": 4,
    "class": 7,
    "cs": -1,
    "id": 174,
    "name": "司徒宇",
    "price": 2200,
    "origin_desc": "江湖伙伴，需购买【骨雕玉坠】，完成任务后获取",
    "include": {
     "1": 10056,
     "2": 7176
    }
   },
   "item": 10056,
   "quantity": 1,
   "definition": {
    "name": "司徒宇·邀请凭证",
    "originalId": 10056,
    "category": "杂项",
    "rewardItem": true,
    "desc": "司徒宇·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10056.png"
   }
  },
  {
   "id": 175,
   "category": 7,
   "name": "沙孤兰",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "限定伙伴，需参与专属活动获取",
   "iconPath": "assets/jianghu/mall/partner-10039.png",
   "rewards": [
    {
     "item": 10039,
     "quantity": 1,
     "definition": {
      "name": "沙孤兰·邀请凭证",
      "originalId": 10039,
      "category": "杂项",
      "rewardItem": true,
      "desc": "沙孤兰·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10039.png"
     }
    }
   ],
   "raw": {
    "xianding": 3,
    "class": 7,
    "cs": -1,
    "id": 175,
    "name": "沙孤兰",
    "origin_desc": "限定伙伴，需参与专属活动获取",
    "include": {
     "1": 10039,
     "2": 7072
    }
   },
   "item": 10039,
   "quantity": 1,
   "definition": {
    "name": "沙孤兰·邀请凭证",
    "originalId": 10039,
    "category": "杂项",
    "rewardItem": true,
    "desc": "沙孤兰·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10039.png"
   }
  },
  {
   "id": 176,
   "category": 7,
   "name": "夜无幽",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "限定伙伴，需参与专属活动获取",
   "iconPath": "assets/jianghu/mall/partner-10037.png",
   "rewards": [
    {
     "item": 10037,
     "quantity": 1,
     "definition": {
      "name": "夜无幽·邀请凭证",
      "originalId": 10037,
      "category": "杂项",
      "rewardItem": true,
      "desc": "夜无幽·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10037.png"
     }
    }
   ],
   "raw": {
    "xianding": 3,
    "class": 7,
    "cs": -1,
    "id": 176,
    "name": "夜无幽",
    "origin_desc": "限定伙伴，需参与专属活动获取",
    "include": {
     "1": 10037,
     "2": 7087
    }
   },
   "item": 10037,
   "quantity": 1,
   "definition": {
    "name": "夜无幽·邀请凭证",
    "originalId": 10037,
    "category": "杂项",
    "rewardItem": true,
    "desc": "夜无幽·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10037.png"
   }
  },
  {
   "id": 177,
   "category": 7,
   "name": "白鹭",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "限定伙伴，需参与专属活动获取",
   "iconPath": "assets/jianghu/mall/partner-10055.png",
   "rewards": [
    {
     "item": 10055,
     "quantity": 1,
     "definition": {
      "name": "白鹭·邀请凭证",
      "originalId": 10055,
      "category": "杂项",
      "rewardItem": true,
      "desc": "白鹭·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10055.png"
     }
    }
   ],
   "raw": {
    "xianding": 3,
    "class": 7,
    "cs": -1,
    "id": 177,
    "name": "白鹭",
    "origin_desc": "限定伙伴，需参与专属活动获取",
    "include": {
     "1": 10055,
     "2": 7172
    }
   },
   "item": 10055,
   "quantity": 1,
   "definition": {
    "name": "白鹭·邀请凭证",
    "originalId": 10055,
    "category": "杂项",
    "rewardItem": true,
    "desc": "白鹭·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10055.png"
   }
  },
  {
   "id": 178,
   "category": 7,
   "name": "拓拔浚",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "奇遇伙伴，需触发江湖奇遇，完成任务后获取。",
   "iconPath": "assets/jianghu/mall/partner-10033.png",
   "rewards": [
    {
     "item": 10033,
     "quantity": 1,
     "definition": {
      "name": "拓拔浚·邀请凭证",
      "originalId": 10033,
      "category": "杂项",
      "rewardItem": true,
      "desc": "拓拔浚·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10033.png"
     }
    }
   ],
   "raw": {
    "xianding": 5,
    "class": 7,
    "cs": -1,
    "id": 178,
    "name": "拓拔浚",
    "origin_desc": "奇遇伙伴，需触发江湖奇遇，完成任务后获取。",
    "include": {
     "1": 10033,
     "2": 7066,
     "3": 7241
    }
   },
   "item": 10033,
   "quantity": 1,
   "definition": {
    "name": "拓拔浚·邀请凭证",
    "originalId": 10033,
    "category": "杂项",
    "rewardItem": true,
    "desc": "拓拔浚·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10033.png"
   }
  },
  {
   "id": 179,
   "category": 7,
   "name": "钟无月",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "势力伙伴，需加入六扇门，达成一定条件后获取",
   "iconPath": "assets/jianghu/mall/partner-10025.png",
   "rewards": [
    {
     "item": 10025,
     "quantity": 1,
     "definition": {
      "name": "钟无月·邀请凭证",
      "originalId": 10025,
      "category": "杂项",
      "rewardItem": true,
      "desc": "钟无月·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10025.png"
     }
    }
   ],
   "raw": {
    "xianding": 6,
    "class": 7,
    "cs": -1,
    "id": 179,
    "name": "钟无月",
    "origin_desc": "势力伙伴，需加入六扇门，达成一定条件后获取",
    "include": {
     "1": 10025,
     "2": 7022
    }
   },
   "item": 10025,
   "quantity": 1,
   "definition": {
    "name": "钟无月·邀请凭证",
    "originalId": 10025,
    "category": "杂项",
    "rewardItem": true,
    "desc": "钟无月·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10025.png"
   }
  },
  {
   "id": 180,
   "category": 7,
   "name": "姜逸尘",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "势力伙伴，需加入拘魂阁，达成一定条件后获取",
   "iconPath": "assets/jianghu/mall/partner-10026.png",
   "rewards": [
    {
     "item": 10026,
     "quantity": 1,
     "definition": {
      "name": "姜逸尘·邀请凭证",
      "originalId": 10026,
      "category": "杂项",
      "rewardItem": true,
      "desc": "姜逸尘·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10026.png"
     }
    }
   ],
   "raw": {
    "xianding": 6,
    "class": 7,
    "cs": -1,
    "id": 180,
    "name": "姜逸尘",
    "origin_desc": "势力伙伴，需加入拘魂阁，达成一定条件后获取",
    "include": {
     "1": 10026,
     "2": 7011
    }
   },
   "item": 10026,
   "quantity": 1,
   "definition": {
    "name": "姜逸尘·邀请凭证",
    "originalId": 10026,
    "category": "杂项",
    "rewardItem": true,
    "desc": "姜逸尘·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10026.png"
   }
  },
  {
   "id": 181,
   "category": 7,
   "name": "孟翔",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "江湖伙伴，需集齐【独臂刀客】残页，完成任务后获取。",
   "iconPath": "assets/jianghu/mall/partner-10027.png",
   "rewards": [
    {
     "item": 10027,
     "quantity": 1,
     "definition": {
      "name": "孟翔·邀请凭证",
      "originalId": 10027,
      "category": "杂项",
      "rewardItem": true,
      "desc": "孟翔·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10027.png"
     }
    }
   ],
   "raw": {
    "xianding": 5,
    "class": 7,
    "cs": -1,
    "id": 181,
    "name": "孟翔",
    "origin_desc": "江湖伙伴，需集齐【独臂刀客】残页，完成任务后获取。",
    "include": {
     "1": 10027,
     "2": 7043
    }
   },
   "item": 10027,
   "quantity": 1,
   "definition": {
    "name": "孟翔·邀请凭证",
    "originalId": 10027,
    "category": "杂项",
    "rewardItem": true,
    "desc": "孟翔·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10027.png"
   }
  },
  {
   "id": 182,
   "category": 7,
   "name": "厉若海",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "初始伙伴，仅能在初入江湖时选择获取",
   "iconPath": "assets/jianghu/mall/partner-10013.png",
   "rewards": [
    {
     "item": 10013,
     "quantity": 1,
     "definition": {
      "name": "厉若海·邀请凭证",
      "originalId": 10013,
      "category": "杂项",
      "rewardItem": true,
      "desc": "厉若海·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10013.png"
     }
    }
   ],
   "raw": {
    "xianding": 6,
    "class": 7,
    "cs": -1,
    "id": 182,
    "name": "厉若海",
    "origin_desc": "初始伙伴，仅能在初入江湖时选择获取",
    "include": {
     "1": 10013,
     "2": 7015
    }
   },
   "item": 10013,
   "quantity": 1,
   "definition": {
    "name": "厉若海·邀请凭证",
    "originalId": 10013,
    "category": "杂项",
    "rewardItem": true,
    "desc": "厉若海·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10013.png"
   }
  },
  {
   "id": 183,
   "category": 7,
   "name": "苏念雪",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "初始伙伴，仅能在初入江湖时选择获取",
   "iconPath": "assets/jianghu/mall/partner-10012.png",
   "rewards": [
    {
     "item": 10012,
     "quantity": 1,
     "definition": {
      "name": "苏念雪·邀请凭证",
      "originalId": 10012,
      "category": "杂项",
      "rewardItem": true,
      "desc": "苏念雪·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10012.png"
     }
    }
   ],
   "raw": {
    "xianding": 6,
    "class": 7,
    "cs": -1,
    "id": 183,
    "name": "苏念雪",
    "origin_desc": "初始伙伴，仅能在初入江湖时选择获取",
    "include": {
     "1": 10012,
     "2": 7019
    }
   },
   "item": 10012,
   "quantity": 1,
   "definition": {
    "name": "苏念雪·邀请凭证",
    "originalId": 10012,
    "category": "杂项",
    "rewardItem": true,
    "desc": "苏念雪·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10012.png"
   }
  },
  {
   "id": 184,
   "category": 7,
   "name": "陈元封",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "初始伙伴，仅能在初入江湖时选择获取",
   "iconPath": "assets/jianghu/mall/partner-10011.png",
   "rewards": [
    {
     "item": 10011,
     "quantity": 1,
     "definition": {
      "name": "陈元封·邀请凭证",
      "originalId": 10011,
      "category": "杂项",
      "rewardItem": true,
      "desc": "陈元封·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10011.png"
     }
    }
   ],
   "raw": {
    "xianding": 6,
    "class": 7,
    "cs": -1,
    "id": 184,
    "name": "陈元封",
    "origin_desc": "初始伙伴，仅能在初入江湖时选择获取",
    "include": {
     "1": 10011,
     "2": 7014
    }
   },
   "item": 10011,
   "quantity": 1,
   "definition": {
    "name": "陈元封·邀请凭证",
    "originalId": 10011,
    "category": "杂项",
    "rewardItem": true,
    "desc": "陈元封·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10011.png"
   }
  },
  {
   "id": 185,
   "category": 7,
   "name": "柳如意",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "江湖伙伴，需完成专属支线任务后获取",
   "iconPath": "assets/jianghu/mall/partner-10015.png",
   "rewards": [
    {
     "item": 10015,
     "quantity": 1,
     "definition": {
      "name": "柳如意·邀请凭证",
      "originalId": 10015,
      "category": "杂项",
      "rewardItem": true,
      "desc": "柳如意·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10015.png"
     }
    }
   ],
   "raw": {
    "xianding": 5,
    "class": 7,
    "cs": -1,
    "id": 185,
    "name": "柳如意",
    "origin_desc": "江湖伙伴，需完成专属支线任务后获取",
    "include": {
     "1": 10015,
     "2": 7016
    }
   },
   "item": 10015,
   "quantity": 1,
   "definition": {
    "name": "柳如意·邀请凭证",
    "originalId": 10015,
    "category": "杂项",
    "rewardItem": true,
    "desc": "柳如意·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10015.png"
   }
  },
  {
   "id": 186,
   "category": 7,
   "name": "陶渊溢",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "江湖伙伴，需完成专属支线任务后获取",
   "iconPath": "assets/jianghu/mall/partner-10024.png",
   "rewards": [
    {
     "item": 10024,
     "quantity": 1,
     "definition": {
      "name": "陶渊溢·邀请凭证",
      "originalId": 10024,
      "category": "杂项",
      "rewardItem": true,
      "desc": "陶渊溢·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10024.png"
     }
    }
   ],
   "raw": {
    "xianding": 5,
    "class": 7,
    "cs": -1,
    "id": 186,
    "name": "陶渊溢",
    "origin_desc": "江湖伙伴，需完成专属支线任务后获取",
    "include": {
     "1": 10024,
     "2": 7042
    }
   },
   "item": 10024,
   "quantity": 1,
   "definition": {
    "name": "陶渊溢·邀请凭证",
    "originalId": 10024,
    "category": "杂项",
    "rewardItem": true,
    "desc": "陶渊溢·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10024.png"
   }
  },
  {
   "id": 187,
   "category": 7,
   "name": "田鹏",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "江湖伙伴，需完成南阳渡阶段主线剧情后获取",
   "iconPath": "assets/jianghu/mall/partner-10014.png",
   "rewards": [
    {
     "item": 10014,
     "quantity": 1,
     "definition": {
      "name": "田鹏·邀请凭证",
      "originalId": 10014,
      "category": "杂项",
      "rewardItem": true,
      "desc": "田鹏·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10014.png"
     }
    }
   ],
   "raw": {
    "xianding": 5,
    "class": 7,
    "cs": -1,
    "id": 187,
    "name": "田鹏",
    "origin_desc": "江湖伙伴，需完成南阳渡阶段主线剧情后获取",
    "include": {
     "1": 10014,
     "2": 7005
    }
   },
   "item": 10014,
   "quantity": 1,
   "definition": {
    "name": "田鹏·邀请凭证",
    "originalId": 10014,
    "category": "杂项",
    "rewardItem": true,
    "desc": "田鹏·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10014.png"
   }
  },
  {
   "id": 188,
   "category": 7,
   "name": "丁小飞",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "江湖伙伴，需完成专属支线任务后获取",
   "iconPath": "assets/jianghu/mall/partner-10040.png",
   "rewards": [
    {
     "item": 10040,
     "quantity": 1,
     "definition": {
      "name": "丁小飞·邀请凭证",
      "originalId": 10040,
      "category": "杂项",
      "rewardItem": true,
      "desc": "丁小飞·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10040.png"
     }
    }
   ],
   "raw": {
    "xianding": 5,
    "class": 7,
    "cs": -1,
    "id": 188,
    "name": "丁小飞",
    "origin_desc": "江湖伙伴，需完成专属支线任务后获取",
    "include": {
     "1": 10040,
     "2": 7078
    }
   },
   "item": 10040,
   "quantity": 1,
   "definition": {
    "name": "丁小飞·邀请凭证",
    "originalId": 10040,
    "category": "杂项",
    "rewardItem": true,
    "desc": "丁小飞·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10040.png"
   }
  },
  {
   "id": 189,
   "category": 7,
   "name": "李大吉",
   "price": 3000,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "限定伙伴，需参与专属活动获取",
   "iconPath": "assets/jianghu/mall/partner-10058.png",
   "rewards": [
    {
     "item": 10058,
     "quantity": 1,
     "definition": {
      "name": "李大吉·邀请凭证",
      "originalId": 10058,
      "category": "杂项",
      "rewardItem": true,
      "desc": "李大吉·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10058.png"
     }
    }
   ],
   "raw": {
    "xianding": 2,
    "class": 7,
    "cs": -1,
    "id": 189,
    "name": "李大吉",
    "price": 3000,
    "origin_desc": "限定伙伴，需参与专属活动获取",
    "include": {
     "1": 10058,
     "2": 7196
    }
   },
   "item": 10058,
   "quantity": 1,
   "definition": {
    "name": "李大吉·邀请凭证",
    "originalId": 10058,
    "category": "杂项",
    "rewardItem": true,
    "desc": "李大吉·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10058.png"
   }
  },
  {
   "id": 190,
   "category": 7,
   "name": "央蛮",
   "price": 3000,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "限定伙伴，需参与专属活动获取",
   "iconPath": "assets/jianghu/mall/partner-10059.png",
   "rewards": [
    {
     "item": 10059,
     "quantity": 1,
     "definition": {
      "name": "央蛮·邀请凭证",
      "originalId": 10059,
      "category": "杂项",
      "rewardItem": true,
      "desc": "央蛮·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10059.png"
     }
    }
   ],
   "raw": {
    "xianding": 2,
    "class": 7,
    "cs": -1,
    "id": 190,
    "name": "央蛮",
    "price": 3000,
    "origin_desc": "限定伙伴，需参与专属活动获取",
    "include": {
     "1": 10059,
     "2": 7391,
     "3": 7378,
     "4": 7500
    }
   },
   "item": 10059,
   "quantity": 1,
   "definition": {
    "name": "央蛮·邀请凭证",
    "originalId": 10059,
    "category": "杂项",
    "rewardItem": true,
    "desc": "央蛮·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10059.png"
   }
  },
  {
   "id": 191,
   "category": 7,
   "name": "石小鲁",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "限定伙伴，需参与专属活动获取",
   "iconPath": "assets/jianghu/mall/partner-10062.png",
   "rewards": [
    {
     "item": 10062,
     "quantity": 1,
     "definition": {
      "name": "石小鲁·邀请凭证",
      "originalId": 10062,
      "category": "杂项",
      "rewardItem": true,
      "desc": "石小鲁·邀请凭证",
      "iconPath": "assets/jianghu/mall/partner-10062.png"
     }
    }
   ],
   "raw": {
    "xianding": 3,
    "class": 7,
    "cs": -1,
    "id": 191,
    "name": "石小鲁",
    "origin_desc": "限定伙伴，需参与专属活动获取",
    "include": {
     "1": 10062,
     "2": 7196
    }
   },
   "item": 10062,
   "quantity": 1,
   "definition": {
    "name": "石小鲁·邀请凭证",
    "originalId": 10062,
    "category": "杂项",
    "rewardItem": true,
    "desc": "石小鲁·邀请凭证",
    "iconPath": "assets/jianghu/mall/partner-10062.png"
   }
  },
  {
   "id": 200,
   "category": 6,
   "name": "练功服",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一件武馆里常见的练功服。#1850de#(武馆有售）",
   "iconPath": "assets/jianghu/mall/7023.png",
   "rewards": [
    {
     "item": 7023,
     "quantity": 1,
     "definition": {
      "name": "练功服",
      "originalId": 7023,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件武馆里常见的练功服。",
      "iconPath": "assets/jianghu/mall/7023.png"
     }
    }
   ],
   "raw": {
    "name": "练功服",
    "class": 6,
    "cs": -1,
    "id": 200,
    "icon": 7023,
    "desc": "这是一件武馆里常见的练功服。#1850de#(武馆有售）",
    "include": {
     "1": 7023,
     "2": 1
    }
   },
   "item": 7023,
   "quantity": 1,
   "definition": {
    "name": "练功服",
    "originalId": 7023,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件武馆里常见的练功服。",
    "iconPath": "assets/jianghu/mall/7023.png"
   }
  },
  {
   "id": 201,
   "category": 6,
   "name": "长布袍",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这件长布袍做工马虎，看上去挺寒酸的。#1850de#(姑苏布庄售)",
   "iconPath": "assets/jianghu/mall/7001.png",
   "rewards": [
    {
     "item": 7001,
     "quantity": 1,
     "definition": {
      "name": "长布袍",
      "originalId": 7001,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件藏青色的寻常短衫，做工马马虎虎，不过用来日常生活是足够了。",
      "iconPath": "assets/jianghu/mall/7001.png"
     }
    }
   ],
   "raw": {
    "name": "长布袍",
    "class": 6,
    "cs": -1,
    "id": 201,
    "icon": 7001,
    "desc": "这件长布袍做工马虎，看上去挺寒酸的。#1850de#(姑苏布庄售)",
    "include": {
     "1": 7001,
     "2": 1
    }
   },
   "item": 7001,
   "quantity": 1,
   "definition": {
    "name": "长布袍",
    "originalId": 7001,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件藏青色的寻常短衫，做工马马虎虎，不过用来日常生活是足够了。",
    "iconPath": "assets/jianghu/mall/7001.png"
   }
  },
  {
   "id": 202,
   "category": 6,
   "name": "葛布袍",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这件长袍因为耐穿，所以较受江湖人士欢迎。#1850de#(杭州布庄售)",
   "iconPath": "assets/jianghu/mall/7014.png",
   "rewards": [
    {
     "item": 7014,
     "quantity": 1,
     "definition": {
      "name": "葛布袍",
      "originalId": 7014,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件葛布袍，因为比较耐穿，所以比较受江湖人士的欢迎。",
      "iconPath": "assets/jianghu/mall/7014.png"
     }
    }
   ],
   "raw": {
    "name": "葛布袍",
    "class": 6,
    "cs": -1,
    "id": 202,
    "icon": 7014,
    "desc": "这件长袍因为耐穿，所以较受江湖人士欢迎。#1850de#(杭州布庄售)",
    "include": {
     "1": 7014,
     "2": 1
    }
   },
   "item": 7014,
   "quantity": 1,
   "definition": {
    "name": "葛布袍",
    "originalId": 7014,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件葛布袍，因为比较耐穿，所以比较受江湖人士的欢迎。",
    "iconPath": "assets/jianghu/mall/7014.png"
   }
  },
  {
   "id": 203,
   "category": 6,
   "name": "蓝布袍",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这件布袍因为耐穿，所以较受江湖人士欢迎。#1850de#(洛阳布庄售)",
   "iconPath": "assets/jianghu/mall/7015.png",
   "rewards": [
    {
     "item": 7015,
     "quantity": 1,
     "definition": {
      "name": "蓝布袍",
      "originalId": 7015,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件蓝布袍，因为比较耐穿，所以比较受江湖人士的欢迎。",
      "iconPath": "assets/jianghu/mall/7015.png"
     }
    }
   ],
   "raw": {
    "name": "蓝布袍",
    "class": 6,
    "cs": -1,
    "id": 203,
    "icon": 7015,
    "desc": "这件布袍因为耐穿，所以较受江湖人士欢迎。#1850de#(洛阳布庄售)",
    "include": {
     "1": 7015,
     "2": 1
    }
   },
   "item": 7015,
   "quantity": 1,
   "definition": {
    "name": "蓝布袍",
    "originalId": 7015,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件蓝布袍，因为比较耐穿，所以比较受江湖人士的欢迎。",
    "iconPath": "assets/jianghu/mall/7015.png"
   }
  },
  {
   "id": 204,
   "category": 6,
   "name": "劲装长衫",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "质地轻巧舒适，适合习武之人穿着。#1850de#(洛阳布庄售)",
   "iconPath": "assets/jianghu/mall/7008.png",
   "rewards": [
    {
     "item": 7008,
     "quantity": 1,
     "definition": {
      "name": "劲装长衫",
      "originalId": 7008,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件长衫，质地非常轻巧舒适，适合习武之人穿着，稍微混出点名堂的江湖人士都喜欢穿。",
      "iconPath": "assets/jianghu/mall/7008.png"
     }
    }
   ],
   "raw": {
    "name": "劲装长衫",
    "class": 6,
    "cs": -1,
    "id": 204,
    "icon": 7008,
    "desc": "质地轻巧舒适，适合习武之人穿着。#1850de#(洛阳布庄售)",
    "include": {
     "1": 7008,
     "2": 1
    }
   },
   "item": 7008,
   "quantity": 1,
   "definition": {
    "name": "劲装长衫",
    "originalId": 7008,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件长衫，质地非常轻巧舒适，适合习武之人穿着，稍微混出点名堂的江湖人士都喜欢穿。",
    "iconPath": "assets/jianghu/mall/7008.png"
   }
  },
  {
   "id": 205,
   "category": 6,
   "name": "青澜衫",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这套衣服采用上等面料缝制。#1850de#(幽州布庄售)",
   "iconPath": "assets/jianghu/mall/7039.png",
   "rewards": [
    {
     "item": 7039,
     "quantity": 1,
     "definition": {
      "name": "青澜衫",
      "originalId": 7039,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这套衣服采用上等面料缝制，又加入跨时代的拼接元素，引领时代潮流，即使过了几千年也不会显得落后。",
      "iconPath": "assets/jianghu/mall/7039.png"
     }
    }
   ],
   "raw": {
    "name": "青澜衫",
    "class": 6,
    "cs": -1,
    "id": 205,
    "icon": 7039,
    "desc": "这套衣服采用上等面料缝制。#1850de#(幽州布庄售)",
    "include": {
     "1": 7039,
     "2": 1
    }
   },
   "item": 7039,
   "quantity": 1,
   "definition": {
    "name": "青澜衫",
    "originalId": 7039,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这套衣服采用上等面料缝制，又加入跨时代的拼接元素，引领时代潮流，即使过了几千年也不会显得落后。",
    "iconPath": "assets/jianghu/mall/7039.png"
   }
  },
  {
   "id": 206,
   "category": 6,
   "name": "青衫",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这件青色长衫穿在身上颇有番宗师的神采。#1850de#(凤鸣集布庄售)",
   "iconPath": "assets/jianghu/mall/7006.png",
   "rewards": [
    {
     "item": 7006,
     "quantity": 1,
     "definition": {
      "name": "青衫",
      "originalId": 7006,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件青色的长衫，穿在身上颇有一番宗师的神采。",
      "iconPath": "assets/jianghu/mall/7006.png"
     }
    }
   ],
   "raw": {
    "name": "青衫",
    "class": 6,
    "cs": -1,
    "id": 206,
    "icon": 7006,
    "desc": "这件青色长衫穿在身上颇有番宗师的神采。#1850de#(凤鸣集布庄售)",
    "include": {
     "1": 7006,
     "2": 1
    }
   },
   "item": 7006,
   "quantity": 1,
   "definition": {
    "name": "青衫",
    "originalId": 7006,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件青色的长衫，穿在身上颇有一番宗师的神采。",
    "iconPath": "assets/jianghu/mall/7006.png"
   }
  },
  {
   "id": 207,
   "category": 6,
   "name": "绸布衫",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "白色的绸布衫，多为儒生所青睐。#1850de#(洛阳布庄售)",
   "iconPath": "assets/jianghu/mall/7004.png",
   "rewards": [
    {
     "item": 7004,
     "quantity": 1,
     "definition": {
      "name": "绸布衫",
      "originalId": 7004,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套白色的绸布衫，穿在身上自然散发着一种儒雅气质，多为儒生所青睐。",
      "iconPath": "assets/jianghu/mall/7004.png"
     }
    }
   ],
   "raw": {
    "name": "绸布衫",
    "class": 6,
    "cs": -1,
    "id": 207,
    "icon": 7004,
    "desc": "白色的绸布衫，多为儒生所青睐。#1850de#(洛阳布庄售)",
    "include": {
     "1": 7004,
     "2": 1
    }
   },
   "item": 7004,
   "quantity": 1,
   "definition": {
    "name": "绸布衫",
    "originalId": 7004,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套白色的绸布衫，穿在身上自然散发着一种儒雅气质，多为儒生所青睐。",
    "iconPath": "assets/jianghu/mall/7004.png"
   }
  },
  {
   "id": 208,
   "category": 6,
   "name": "云罗衫",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "稍混出点名堂的江湖人士都喜爱这件长衫。#1850de#(凤鸣集布庄售)",
   "iconPath": "assets/jianghu/mall/7010.png",
   "rewards": [
    {
     "item": 7010,
     "quantity": 1,
     "definition": {
      "name": "云罗衫",
      "originalId": 7010,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件挺拔的长衫，可以让人气质大增，稍微混出点名堂的江湖人士都非常喜爱。",
      "iconPath": "assets/jianghu/mall/7010.png"
     }
    }
   ],
   "raw": {
    "name": "云罗衫",
    "class": 6,
    "cs": -1,
    "id": 208,
    "icon": 7010,
    "desc": "稍混出点名堂的江湖人士都喜爱这件长衫。#1850de#(凤鸣集布庄售)",
    "include": {
     "1": 7010,
     "2": 1
    }
   },
   "item": 7010,
   "quantity": 1,
   "definition": {
    "name": "云罗衫",
    "originalId": 7010,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件挺拔的长衫，可以让人气质大增，稍微混出点名堂的江湖人士都非常喜爱。",
    "iconPath": "assets/jianghu/mall/7010.png"
   }
  },
  {
   "id": 209,
   "category": 6,
   "name": "劲装长袍",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这件长袍由凤鸣集最好的绣娘所缝制。#1850de#(姑苏布庄售)",
   "iconPath": "assets/jianghu/mall/7003.png",
   "rewards": [
    {
     "item": 7003,
     "quantity": 1,
     "definition": {
      "name": "劲装长袍",
      "originalId": 7003,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件由凤鸣集最好的绣娘所缝制的长衫，做工非常细致，穿在身上很舒服。",
      "iconPath": "assets/jianghu/mall/7003.png"
     }
    }
   ],
   "raw": {
    "name": "劲装长袍",
    "class": 6,
    "cs": -1,
    "id": 209,
    "icon": 7003,
    "desc": "这件长袍由凤鸣集最好的绣娘所缝制。#1850de#(姑苏布庄售)",
    "include": {
     "1": 7003,
     "2": 1
    }
   },
   "item": 7003,
   "quantity": 1,
   "definition": {
    "name": "劲装长袍",
    "originalId": 7003,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件由凤鸣集最好的绣娘所缝制的长衫，做工非常细致，穿在身上很舒服。",
    "iconPath": "assets/jianghu/mall/7003.png"
   }
  },
  {
   "id": 210,
   "category": 6,
   "name": "青竹衫",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这件衣衫由别人丢弃的陈旧杂碎布片制成的。#1850de#(姑苏布庄售)",
   "iconPath": "assets/jianghu/mall/7016.png",
   "rewards": [
    {
     "item": 7016,
     "quantity": 1,
     "definition": {
      "name": "青竹衫",
      "originalId": 7016,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件由别人丢弃的陈旧杂碎布片制成的衣衫，常常是僧人为了表示苦修，破除对穿着的贪求所穿。",
      "iconPath": "assets/jianghu/mall/7016.png"
     }
    }
   ],
   "raw": {
    "name": "青竹衫",
    "class": 6,
    "cs": -1,
    "id": 210,
    "icon": 7016,
    "desc": "这件衣衫由别人丢弃的陈旧杂碎布片制成的。#1850de#(姑苏布庄售)",
    "include": {
     "1": 7016,
     "2": 1
    }
   },
   "item": 7016,
   "quantity": 1,
   "definition": {
    "name": "青竹衫",
    "originalId": 7016,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件由别人丢弃的陈旧杂碎布片制成的衣衫，常常是僧人为了表示苦修，破除对穿着的贪求所穿。",
    "iconPath": "assets/jianghu/mall/7016.png"
   }
  },
  {
   "id": 211,
   "category": 6,
   "name": "天行衫",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "由天蚕丝所制，广受一众江湖侠士的喜爱。#1850de#(杭州布庄售)",
   "iconPath": "assets/jianghu/mall/7002.png",
   "rewards": [
    {
     "item": 7002,
     "quantity": 1,
     "definition": {
      "name": "天行衫",
      "originalId": 7002,
      "category": "杂项",
      "rewardItem": true,
      "desc": "此衫乃是由天蚕丝所制，穿在身上轻盈无比，袖口与腰封处干净利落，广受一众江湖侠士的喜爱。",
      "iconPath": "assets/jianghu/mall/7002.png"
     }
    }
   ],
   "raw": {
    "name": "天行衫",
    "class": 6,
    "cs": -1,
    "id": 211,
    "icon": 7002,
    "desc": "由天蚕丝所制，广受一众江湖侠士的喜爱。#1850de#(杭州布庄售)",
    "include": {
     "1": 7002,
     "2": 1
    }
   },
   "item": 7002,
   "quantity": 1,
   "definition": {
    "name": "天行衫",
    "originalId": 7002,
    "category": "杂项",
    "rewardItem": true,
    "desc": "此衫乃是由天蚕丝所制，穿在身上轻盈无比，袖口与腰封处干净利落，广受一众江湖侠士的喜爱。",
    "iconPath": "assets/jianghu/mall/7002.png"
   }
  },
  {
   "id": 212,
   "category": 6,
   "name": "紫沉衣",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "由上好的绸缎所缝制，耐脏不易破损。#1850de#(杭州布庄售)",
   "iconPath": "assets/jianghu/mall/7011.png",
   "rewards": [
    {
     "item": 7011,
     "quantity": 1,
     "definition": {
      "name": "紫沉衣",
      "originalId": 7011,
      "category": "杂项",
      "rewardItem": true,
      "desc": "由上好的紫色绸缎所缝制，耐脏不易破损，公门中人多有穿戴。",
      "iconPath": "assets/jianghu/mall/7011.png"
     }
    }
   ],
   "raw": {
    "name": "紫沉衣",
    "class": 6,
    "cs": -1,
    "id": 212,
    "icon": 7011,
    "desc": "由上好的绸缎所缝制，耐脏不易破损。#1850de#(杭州布庄售)",
    "include": {
     "1": 7011,
     "2": 1
    }
   },
   "item": 7011,
   "quantity": 1,
   "definition": {
    "name": "紫沉衣",
    "originalId": 7011,
    "category": "杂项",
    "rewardItem": true,
    "desc": "由上好的紫色绸缎所缝制，耐脏不易破损，公门中人多有穿戴。",
    "iconPath": "assets/jianghu/mall/7011.png"
   }
  },
  {
   "id": 213,
   "category": 6,
   "name": "赤绸锦衫",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是套暗朱色的织锦华服。#1850de#(成都布庄售)",
   "iconPath": "assets/jianghu/mall/7024.png",
   "rewards": [
    {
     "item": 7024,
     "quantity": 1,
     "definition": {
      "name": "赤绸锦衫",
      "originalId": 7024,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套暗朱色的织锦华服，由上好的江南布料制成，外衫的袖口与下摆处有细细的金丝缠绕，穿在身上利落又不失贵气。",
      "iconPath": "assets/jianghu/mall/7024.png"
     }
    }
   ],
   "raw": {
    "name": "赤绸锦衫",
    "class": 6,
    "cs": -1,
    "id": 213,
    "icon": 7024,
    "desc": "这是套暗朱色的织锦华服。#1850de#(成都布庄售)",
    "include": {
     "1": 7024,
     "2": 1
    }
   },
   "item": 7024,
   "quantity": 1,
   "definition": {
    "name": "赤绸锦衫",
    "originalId": 7024,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套暗朱色的织锦华服，由上好的江南布料制成，外衫的袖口与下摆处有细细的金丝缠绕，穿在身上利落又不失贵气。",
    "iconPath": "assets/jianghu/mall/7024.png"
   }
  },
  {
   "id": 214,
   "category": 6,
   "name": "薄罗长袍",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一套棕灰色的长袍。#1850de#(成都布庄售)",
   "iconPath": "assets/jianghu/mall/7025.png",
   "rewards": [
    {
     "item": 7025,
     "quantity": 1,
     "definition": {
      "name": "薄罗长袍",
      "originalId": 7025,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套棕灰色的长袍，袖口紧箍，下摆适中，长袍上的花纹并不多，但仅有的几处无一不是精心刺绣，穿在身上有种简约的华美之感。",
      "iconPath": "assets/jianghu/mall/7025.png"
     }
    }
   ],
   "raw": {
    "name": "薄罗长袍",
    "class": 6,
    "cs": -1,
    "id": 214,
    "icon": 7025,
    "desc": "这是一套棕灰色的长袍。#1850de#(成都布庄售)",
    "include": {
     "1": 7025,
     "2": 1
    }
   },
   "item": 7025,
   "quantity": 1,
   "definition": {
    "name": "薄罗长袍",
    "originalId": 7025,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套棕灰色的长袍，袖口紧箍，下摆适中，长袍上的花纹并不多，但仅有的几处无一不是精心刺绣，穿在身上有种简约的华美之感。",
    "iconPath": "assets/jianghu/mall/7025.png"
   }
  },
  {
   "id": 215,
   "category": 6,
   "name": "锦黄袍",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这套土黄色的锦绣长袍，护肩为小牛皮缝制。#1850de#(幽州布庄售)",
   "iconPath": "assets/jianghu/mall/7038.png",
   "rewards": [
    {
     "item": 7038,
     "quantity": 1,
     "definition": {
      "name": "锦黄袍",
      "originalId": 7038,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一套土黄色的锦绣长袍，护肩为小牛皮缝制，柔软舒适，造型也十分美观。",
      "iconPath": "assets/jianghu/mall/7038.png"
     }
    }
   ],
   "raw": {
    "name": "锦黄袍",
    "class": 6,
    "cs": -1,
    "id": 215,
    "icon": 7038,
    "desc": "这套土黄色的锦绣长袍，护肩为小牛皮缝制。#1850de#(幽州布庄售)",
    "include": {
     "1": 7038,
     "2": 1
    }
   },
   "item": 7038,
   "quantity": 1,
   "definition": {
    "name": "锦黄袍",
    "originalId": 7038,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一套土黄色的锦绣长袍，护肩为小牛皮缝制，柔软舒适，造型也十分美观。",
    "iconPath": "assets/jianghu/mall/7038.png"
   }
  },
  {
   "id": 216,
   "category": 6,
   "name": "夜行衣",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这夜行衣穿上能在夜间出行更不易被发现。#1850de#(拘魂阁售）",
   "iconPath": "assets/jianghu/mall/7017.png",
   "rewards": [
    {
     "item": 7017,
     "quantity": 1,
     "definition": {
      "name": "夜行衣",
      "originalId": 7017,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件普通的夜行衣，穿上能在夜间出行更不易被发现，隐藏行踪。",
      "iconPath": "assets/jianghu/mall/7017.png"
     }
    }
   ],
   "raw": {
    "name": "夜行衣",
    "class": 6,
    "cs": -1,
    "id": 216,
    "icon": 7017,
    "desc": "这夜行衣穿上能在夜间出行更不易被发现。#1850de#(拘魂阁售）",
    "include": {
     "1": 7017,
     "2": 1
    }
   },
   "item": 7017,
   "quantity": 1,
   "definition": {
    "name": "夜行衣",
    "originalId": 7017,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件普通的夜行衣，穿上能在夜间出行更不易被发现，隐藏行踪。",
    "iconPath": "assets/jianghu/mall/7017.png"
   }
  },
  {
   "id": 217,
   "category": 6,
   "name": "乌缕衫",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这件乌缕衫用江南绣庄独有的针法编织而成。#1850de#(拘魂阁售）",
   "iconPath": "assets/jianghu/mall/7009.png",
   "rewards": [
    {
     "item": 7009,
     "quantity": 1,
     "definition": {
      "name": "乌缕衫",
      "originalId": 7009,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这件乌缕衫是用江南绣庄独有的针法编织而成，穿在身上不仅显身材，而且特有气质。",
      "iconPath": "assets/jianghu/mall/7009.png"
     }
    }
   ],
   "raw": {
    "name": "乌缕衫",
    "class": 6,
    "cs": -1,
    "id": 217,
    "icon": 7009,
    "desc": "这件乌缕衫用江南绣庄独有的针法编织而成。#1850de#(拘魂阁售）",
    "include": {
     "1": 7009,
     "2": 1
    }
   },
   "item": 7009,
   "quantity": 1,
   "definition": {
    "name": "乌缕衫",
    "originalId": 7009,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这件乌缕衫是用江南绣庄独有的针法编织而成，穿在身上不仅显身材，而且特有气质。",
    "iconPath": "assets/jianghu/mall/7009.png"
   }
  },
  {
   "id": 218,
   "category": 6,
   "name": "虎沉袍",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "这是一件公门中人办事所穿的袍子。#1850de#(六扇门售）",
   "iconPath": "assets/jianghu/mall/7040.png",
   "rewards": [
    {
     "item": 7040,
     "quantity": 1,
     "definition": {
      "name": "虎沉袍",
      "originalId": 7040,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一件公门中人办事所传的袍子，简洁实用，颇具威严，穿上它，江湖黑白两道的人都能给上几分薄面。",
      "iconPath": "assets/jianghu/mall/7040.png"
     }
    }
   ],
   "raw": {
    "name": "虎沉袍",
    "class": 6,
    "cs": -1,
    "id": 218,
    "icon": 7040,
    "desc": "这是一件公门中人办事所穿的袍子。#1850de#(六扇门售）",
    "include": {
     "1": 7040,
     "2": 1
    }
   },
   "item": 7040,
   "quantity": 1,
   "definition": {
    "name": "虎沉袍",
    "originalId": 7040,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一件公门中人办事所传的袍子，简洁实用，颇具威严，穿上它，江湖黑白两道的人都能给上几分薄面。",
    "iconPath": "assets/jianghu/mall/7040.png"
   }
  },
  {
   "id": 219,
   "category": 6,
   "name": "飞鸢服",
   "price": null,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "六扇门中高级捕快才能拥有的衣服。#1850de#(六扇门售）",
   "iconPath": "assets/jianghu/mall/7041.png",
   "rewards": [
    {
     "item": 7041,
     "quantity": 1,
     "definition": {
      "name": "飞鸢服",
      "originalId": 7041,
      "category": "杂项",
      "rewardItem": true,
      "desc": "六扇门中高级捕快才能拥有的衣服，为江南御用织造坊统一缝制，虽不是官服，却更胜官服。",
      "iconPath": "assets/jianghu/mall/7041.png"
     }
    }
   ],
   "raw": {
    "name": "飞鸢服",
    "class": 6,
    "cs": -1,
    "id": 219,
    "icon": 7041,
    "desc": "六扇门中高级捕快才能拥有的衣服。#1850de#(六扇门售）",
    "include": {
     "1": 7041,
     "2": 1
    }
   },
   "item": 7041,
   "quantity": 1,
   "definition": {
    "name": "飞鸢服",
    "originalId": 7041,
    "category": "杂项",
    "rewardItem": true,
    "desc": "六扇门中高级捕快才能拥有的衣服，为江南御用织造坊统一缝制，虽不是官服，却更胜官服。",
    "iconPath": "assets/jianghu/mall/7041.png"
   }
  },
  {
   "id": 220,
   "category": 6,
   "name": "饰品冠",
   "price": 500,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "韩服预约奖励头饰，无法购买",
   "iconPath": "assets/jianghu/mall/7329.png",
   "rewards": [
    {
     "item": 7329,
     "quantity": 1,
     "definition": {
      "name": "饰品冠",
      "originalId": 7329,
      "category": "杂项",
      "rewardItem": true,
      "desc": "这是一个专门为韩服预约侠士们专属定制的头饰，戴在头上贵气不凡，颇有种高手风范。",
      "iconPath": "assets/jianghu/mall/7329.png"
     }
    }
   ],
   "raw": {
    "name": "饰品冠",
    "cs": -2,
    "desc": "这是一个优雅精致的饰品冠。#1850de#(活动限定，无法购买）",
    "class": 6,
    "origin_desc": "韩服预约奖励头饰，无法购买",
    "id": 220,
    "icon": 7329,
    "price": 500,
    "include": {
     "1": 7329,
     "2": 1
    }
   },
   "item": 7329,
   "quantity": 1,
   "definition": {
    "name": "饰品冠",
    "originalId": 7329,
    "category": "杂项",
    "rewardItem": true,
    "desc": "这是一个专门为韩服预约侠士们专属定制的头饰，戴在头上贵气不凡，颇有种高手风范。",
    "iconPath": "assets/jianghu/mall/7329.png"
   }
  },
  {
   "id": 221,
   "category": 6,
   "name": "樱花盛开",
   "price": 1000,
   "currency": "yuanbao",
   "stockLimit": 1,
   "description": "韩服预约奖励时装，无法购买",
   "iconPath": "assets/jianghu/mall/7328.png",
   "rewards": [
    {
     "item": 7328,
     "quantity": 1,
     "definition": {
      "name": "樱花盛开",
      "originalId": 7328,
      "category": "杂项",
      "rewardItem": true,
      "desc": "材质为柔软丝绸，粉色的设计简约大方，袖子呈曲线状，裙摆宽大，行走时飘逸自然，优雅灵动，体现出上薄下厚的端庄闲雅。整套韩服线条兼具曲线与直线之美，相传此衣源于忠清北道一位大师之手。",
      "iconPath": "assets/jianghu/mall/7328.png"
     }
    }
   ],
   "raw": {
    "name": "樱花盛开",
    "cs": -2,
    "desc": "这是一套简约大方的韩服。#1850de#(活动限定，无法购买）",
    "class": 6,
    "origin_desc": "韩服预约奖励时装，无法购买",
    "id": 221,
    "icon": 7328,
    "price": 1000,
    "include": {
     "1": 7328,
     "2": 1
    }
   },
   "item": 7328,
   "quantity": 1,
   "definition": {
    "name": "樱花盛开",
    "originalId": 7328,
    "category": "杂项",
    "rewardItem": true,
    "desc": "材质为柔软丝绸，粉色的设计简约大方，袖子呈曲线状，裙摆宽大，行走时飘逸自然，优雅灵动，体现出上薄下厚的端庄闲雅。整套韩服线条兼具曲线与直线之美，相传此衣源于忠清北道一位大师之手。",
    "iconPath": "assets/jianghu/mall/7328.png"
   }
  }
 ]
};if(typeof module!=="undefined"&&module.exports)module.exports=config;else root.SharedMallConfig=config;})(globalThis);

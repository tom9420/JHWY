(function(root){'use strict';
// Labels measured from supplied 640x358 map, registered to original 1546x864 texture.
const places=[
  {
    "id": "wangyou",
    "name": "忘忧村",
    "x": 952.1,
    "y": 538.6,
    "level": 1,
    "type": "村落",
    "description": "忘忧村是一个独立于江湖之外的世外桃源，不过刚入江湖的新人都会来此拜访毓秀山庄的贺庄主，以求得其帮助。",
    "descriptionEvidence": "supplied-reference-and-public-guide; version-unconfirmed",
    "referencePoint": [
      394,
      223
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%BF%98%E5%BF%A7%E6%9D%91",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "nanyang",
    "name": "南阳渡",
    "x": 874.8,
    "y": 524.1,
    "level": 10,
    "type": "城镇",
    "description": "南阳渡地处要冲，是江湖上走南闯北的必经之地。此地山灵水秀，人杰地灵，更有南阳四圣的后代坐镇于此。",
    "descriptionEvidence": "public-map-introduction; version-unconfirmed",
    "referencePoint": [
      362,
      217
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%8D%97%E9%98%B3%E6%B8%A1",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "luoyang",
    "name": "洛阳",
    "x": 932.8,
    "y": 420.2,
    "level": null,
    "type": "城镇",
    "description": "洛阳有东都之称，是中原规模最大的城市。商贸兴盛的城中聚集着各类江湖势力；四周又有大派分布，各方往来的道路便利。",
    "referencePoint": [
      386,
      174
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E6%B4%9B%E9%98%B3",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "songshan",
    "name": "嵩山",
    "x": 911,
    "y": 352.6,
    "level": null,
    "type": "山川",
    "description": "少林位于嵩山，是武林中的强大门派。山门靠近洛阳，地理条件有利，能够获得充足的发展资源，少林弟子也遍布各地。",
    "sect": "少林寺",
    "referencePoint": [
      377,
      146
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%B5%A9%E5%B1%B1",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "taiyi",
    "name": "太乙山",
    "x": 783,
    "y": 473.4,
    "level": null,
    "type": "山川",
    "description": "太乙教在太乙山立足已有数百年，是天下闻名的江湖大派。教中尊奉真武大帝，门人以行侠仗义、勇于担当为宗旨。",
    "sect": "太乙教",
    "referencePoint": [
      324,
      196
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%A4%AA%E4%B9%99%E5%B1%B1",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "lingyue",
    "name": "明月峰",
    "x": 754.1,
    "y": 666.6,
    "level": null,
    "type": "山川",
    "description": "明月峰是江湖大派泠月宫的驻地，因其门派只收女弟子，加之明月峰的美景乃天下一绝，故而总有大批游人慕名前来。",
    "descriptionEvidence": "public-map-introduction; version-unconfirmed",
    "sect": "泠月宫",
    "referencePoint": [
      312,
      276
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E6%98%8E%E6%9C%88%E5%B3%B0",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "huashan",
    "name": "华山",
    "x": 626,
    "y": 323.6,
    "level": 40,
    "type": "山川",
    "description": "华山属于五岳，险峻的山势和复杂地形形成了多处险路。山顶是江湖侠士论剑比武之所；随着华山派衰落，山中已逐渐荒凉。",
    "referencePoint": [
      259,
      134
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%8D%8E%E5%B1%B1",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "luoxia",
    "name": "落霞镇",
    "x": 775.8,
    "y": 364.7,
    "level": null,
    "type": "城镇",
    "description": "落霞镇向西通往华山，向东连接洛阳，天刀门就驻扎于此。天刀精于铸造，在江湖上以所铸兵器的品质享有声望。",
    "sect": "天刀门",
    "referencePoint": [
      321,
      151
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E8%90%BD%E9%9C%9E%E9%95%87",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "dunhuang",
    "name": "敦煌",
    "x": 457,
    "y": 270.5,
    "level": null,
    "type": "城镇",
    "description": "敦煌在华山以西，黄沙常年笼罩，人烟较少。前朝将大月氏逐出关外后，留下虎贲军驻守，使当地延续了数百年的安定。",
    "referencePoint": [
      189,
      112
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E6%95%A6%E7%85%8C",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "shifang",
    "name": "十方集",
    "x": 254.1,
    "y": 173.9,
    "level": 90,
    "type": "城镇",
    "description": "十方集最初只是荒漠，水源让这里逐步成为绿洲。它处于西域与中原商贸往来的要道，商队日渐增多，最终发展为西北边地的贸易中心。",
    "referencePoint": [
      105,
      72
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%8D%81%E6%96%B9%E9%9B%86",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "tianshan",
    "name": "天山",
    "x": 348.3,
    "y": 82.1,
    "level": null,
    "type": "山川",
    "description": "天山既有常年不化的积雪、相连的山峰和冰川，也有草原与牛羊。山脚延伸着丝路古道，山中隐藏着与往昔江湖有关的秘密。从十方集西北可前往此处。",
    "referencePoint": [
      144,
      34
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%A4%A9%E5%B1%B1",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "daxueshan",
    "name": "大雪山",
    "x": 362.8,
    "y": 449.3,
    "level": 80,
    "type": "山川",
    "description": "大雪山群峰耸立，冰雪深厚，行路险阻很多。群山脚下的森林中分布着湖泊，清澈的湖水与原始山林相映，构成雪域景色。",
    "referencePoint": [
      150,
      186
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%A4%A7%E9%9B%AA%E5%B1%B1",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "qingcheng",
    "name": "青城山",
    "x": 483.5,
    "y": 560.4,
    "level": 70,
    "type": "山川",
    "description": "青城山林木常绿，起伏的山峰环绕如城。这里以清幽闻名，也是从西域方向前往成都途中必经的山地。",
    "referencePoint": [
      200,
      232
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E9%9D%92%E5%9F%8E%E5%B1%B1",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "chengdu",
    "name": "成都",
    "x": 628.5,
    "y": 618.3,
    "level": null,
    "type": "城镇",
    "description": "成都也称蓉城、锦城，曾经是古蜀的都城，规模在江湖城市中仅次于洛阳等大城。各方势力聚集于此；唐门虽已不及往日，仍有很大的影响。",
    "referencePoint": [
      260,
      256
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E6%88%90%E9%83%BD",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "emei",
    "name": "峨眉山",
    "x": 478.7,
    "y": 710.1,
    "level": null,
    "type": "山川",
    "description": "峨眉山山势陡峭，景色秀美，过去曾有江湖大派在此驻扎。地方志以云色青翠、峰形如修长秀丽的眉黛来解释峨眉之名。",
    "referencePoint": [
      198,
      294
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%B3%A8%E7%9C%89%E5%B1%B1",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "fengming",
    "name": "凤鸣集",
    "x": 742,
    "y": 570,
    "level": 20,
    "type": "城镇",
    "description": "凤鸣集位于通向西南的要道，周围林竹茂密，水流清澈湍急。镇上的太清观与凤鸣书院都是在江湖上具有影响力的势力。",
    "referencePoint": [
      307,
      236
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%87%A4%E9%B8%A3%E9%9B%86",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "shuangwang",
    "name": "双王镇",
    "x": 874.8,
    "y": 606.2,
    "level": 20,
    "type": "城镇",
    "description": "双王镇坐落在长江中游，镇子规模不大，也算不上繁华。经行的商旅却很多，支撑着酒肆和客栈的生意，偶尔还能遇见江湖异人。",
    "referencePoint": [
      362,
      251
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%8F%8C%E7%8E%8B%E9%95%87",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "hengshan",
    "name": "衡山",
    "x": 925.5,
    "y": 661.8,
    "level": 30,
    "type": "山川",
    "description": "衡山为五岳之一，山峰高峻、山脉连绵。衡山派衰落后，山中盗匪与流寇增多；黑风岭附近还有猛虎，已有江湖人士因此遇难。",
    "referencePoint": [
      383,
      274
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E8%A1%A1%E5%B1%B1",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "longquan",
    "name": "龙泉镇",
    "x": 1043.9,
    "y": 647.3,
    "level": 40,
    "type": "城镇",
    "description": "龙泉镇是丘陵包围的水乡，农田广阔，出产丰富。附近湛卢山上的铸剑山庄，也让不少江湖人士慕名前来。",
    "referencePoint": [
      432,
      268
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E9%BE%99%E6%B3%89%E9%95%87",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "hangzhou",
    "name": "杭州",
    "x": 1138.1,
    "y": 577.2,
    "level": null,
    "type": "城镇",
    "description": "杭州是整个江南的中心，亦是江南最大的一座城市。不仅有闻名天下的西湖十景，更有诸如紫阳书院、万贤庄之类的大势力。",
    "descriptionEvidence": "public-map-introduction; version-unconfirmed",
    "referencePoint": [
      471,
      239
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E6%9D%AD%E5%B7%9E",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "gusu",
    "name": "姑苏",
    "x": 1138.1,
    "y": 495.1,
    "level": 30,
    "type": "城镇",
    "description": "姑苏建于太湖之畔，城内外呈现江南水乡景色。湖心的桃花坞尤其有名，这些景致吸引了许多江湖游子在此居住。",
    "referencePoint": [
      471,
      205
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%A7%91%E8%8B%8F",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "taian",
    "name": "泰安镇",
    "x": 1123.6,
    "y": 350.2,
    "level": 20,
    "type": "城镇",
    "description": "泰安镇是坐落于泰山脚下的一个小镇，乃登顶泰山的必经之地。其东边的巨野泽瘴气环绕，据说是九死一生的险地。",
    "descriptionEvidence": "public-map-introduction; version-unconfirmed",
    "mapName": "泰山",
    "referencePoint": [
      465,
      145
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E6%B3%B0%E5%AE%89%E9%95%87",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "youzhou",
    "name": "幽州",
    "x": 1109.1,
    "y": 234.2,
    "level": null,
    "type": "城镇",
    "description": "幽州是北方的军事、交通和商业重镇，城墙高而坚固，防守条件优越。古籍将其与箕星、燕地联系，并以北方幽冥之意解释州名。",
    "referencePoint": [
      459,
      97
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%B9%BD%E5%B7%9E",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "quanzhou",
    "name": "泉州",
    "x": 1159.8,
    "y": 647.3,
    "level": 60,
    "type": "城镇",
    "description": "泉州位于东南海岸，城市虽小，往来人员却十分频繁。港口承担全国海运货物的集散，各种江湖势力也在这里活动。",
    "referencePoint": [
      480,
      268
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E6%B3%89%E5%B7%9E",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "kunlun",
    "name": "昆仑山",
    "type": "地区",
    "level": null,
    "description": "昆仑山又称昆仑虚，常年有冰雪覆盖，群峰之间生长着大片森林。隐士与隐秘势力藏身山中，使这里留下许多江湖旧事。",
    "x": 258.9,
    "y": 323.7,
    "referencePoint": [
      107,
      134
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E6%98%86%E4%BB%91%E5%B1%B1",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "hengshan_north",
    "name": "恒山",
    "type": "地区",
    "level": null,
    "description": "恒山是五岳中的北岳，以雄伟的层峦和高耸的山势著称。它有北方名山之首的地位，也有象征边塞与北方支柱的称号。",
    "x": 973.8,
    "y": 193.2,
    "referencePoint": [
      403,
      80
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E6%81%92%E5%B1%B1",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "cangzhou",
    "name": "沧州",
    "type": "地区",
    "level": 100,
    "description": "沧州东面靠近渤海，州名有沧海之州的含义。当地原本四通八达，商贸和运输兴盛；近年连续遭受水患，逐渐变得荒凉。",
    "x": 1024.5,
    "y": 338.1,
    "referencePoint": [
      424,
      140
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E6%B2%A7%E5%B7%9E",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "story",
      "event": "cangzhouEdictAccepted",
      "hint": "主角100级，完成「李家村疑案」「八荒归元」及厂狱解救洪芝仙。赴洛阳接到血书，向府尹取得并查看诏书，再回报应下沧州一行后开放。",
      "source": "https://yanyu.huijiwiki.com/wiki/沧州",
      "versionVerified": false
    }
  },
  {
    "id": "shan",
    "name": "鄯善",
    "type": "地区",
    "level": null,
    "description": "鄯善曾是西域古国，北魏灭国后逐渐荒废。如今苍狼门将本部设在这里；受邀而来的江湖武人，让寂静的大漠重新有了人气。",
    "x": 551.1,
    "y": 215,
    "referencePoint": [
      228,
      89
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E9%84%AF%E5%96%84",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "qilian",
    "name": "祁连山",
    "type": "地区",
    "level": null,
    "description": "祁连山位于河西走廊南侧山地的北缘，在塞北与华山、中原之间形成屏障，抵挡北方游牧势力。高峰常年积雪，山中藏有矿产、珍贵药材及秘密。",
    "x": 742,
    "y": 270.5,
    "referencePoint": [
      307,
      112
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E7%A5%81%E8%BF%9E%E5%B1%B1",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "saibei",
    "name": "塞北",
    "type": "地区",
    "level": 90,
    "description": "塞北地处当朝疆域边缘，雨水分布的差别使草场与荒原并存。黑貂部落是当地大势力之一，这里也走出过多位影响江湖的豪杰。",
    "x": 879.6,
    "y": 132.8,
    "referencePoint": [
      364,
      55
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%A1%9E%E5%8C%97",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "dali",
    "name": "大理",
    "type": "地区",
    "level": 100,
    "description": "大理位于苍山脚下、洱海岸边，远离中原。苍山派与横澜谷分别控制南北，两派之间矛盾尖锐，与当地秀丽景色形成迥异的江湖局面。",
    "x": 652.6,
    "y": 748.7,
    "referencePoint": [
      270,
      310
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%A4%A7%E7%90%86",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "story",
      "event": "daliArrivalUnlocked",
      "hint": "推进「江湖路远，风起南诏」主线，在金沙江救出木关山并返回主营继续剧情，随后开放前往大理的路线。",
      "source": "https://www.taptap.cn/moment/676903581193864620",
      "versionVerified": false
    }
  },
  {
    "id": "nanling",
    "name": "南岭",
    "type": "地区",
    "level": 50,
    "description": "南岭的名称可追溯到秦汉，原本泛指楚国以南的群山。当地草木茂盛、农作物丰富，西南的灌溪村还以出产状元而闻名。",
    "x": 848.3,
    "y": 760.8,
    "referencePoint": [
      351,
      315
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%8D%97%E5%B2%AD",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "arrival",
      "hint": "实际到访后点亮地区；查看地图或达到建议等级不会自动点亮。",
      "source": "https://yanyu.huijiwiki.com/wiki/平民新手向攻略",
      "versionVerified": false
    }
  },
  {
    "id": "wushan",
    "name": "屋山",
    "type": "地区",
    "level": null,
    "description": "屋山山水幽深，冷铁杉成林，云雾与瀑流相伴。剑王阁隐藏其中，隐世百年后重新现身江湖，山中也随之渐渐热闹起来。",
    "x": 382.1,
    "y": 666.6,
    "referencePoint": [
      158,
      276
    ],
    "positionEvidence": "registered-labelled-map",
    "reference": "local-ui-evidence/05.jpeg",
    "source": "https://wiki.biligame.com/yanyu/%E5%B1%8B%E5%B1%B1",
    "descriptionEvidence": "public-facts-adapted; not-client-verbatim; version-unconfirmed",
    "accessRule": {
      "kind": "story",
      "event": "wushanInvitationComplete",
      "hint": "80级并推进至「情义两难，一人独行」后，赴洛阳收信；在姑苏激发剑法，完成曹烜赫的引荐剧情后开放屋山。加入剑王阁另有条件。",
      "source": "https://wiki.biligame.com/yanyu/剑王阁",
      "versionVerified": false
    }
  }
];
const aliases={"taishan":"taian","泰山":"taian","shaolin":"songshan","少林寺":"songshan","tiandao":"luoxia","天刀门":"luoxia","太乙教":"taiyi","泠月宫":"lingyue"};
function find(id){return places.find(p=>p.id===(aliases[id]||id)||p.name===id);}
function ensure(s){s.worldMap??={};const m=s.worldMap;m.visited??={};m.progress??={};for(const [key,value] of Object.entries(m.visited)){const p=find(key);if(p&&value===true)m.visited[p.id]=true;if(p&&p.id!==key)delete m.visited[key];}m.visited.wangyou=true;const regionFor=key=>({wyc:'wangyou',nyz:'nanyang',ly:'luoyang',lxz:'luoxia',taz:'taian',lin:'taian',dou:'taian',gs:'gusu',swz:'shuangwang',hz:'hangzhou'})[String(key).split('_')[0]];
const journey=s.journey;
for(const [key,cells] of Object.entries(journey?.explored||{})){
 const id=regionFor(key);if(id&&cells&&Object.keys(cells).length)m.visited[id]=true;
}
const previous=regionFor(journey?.lastTransition?.map);if(previous)m.visited[previous]=true;
const chapterRegion=regionFor(journey?.map);
const current=find(chapterRegion||s.currentRegion||s.region)||find('wangyou');m.visited[current.id]=true;m.current=current.id;if(m.selected)m.selected=find(m.selected)?.id||null;m.schemaVersion=3;return m;}
// Progress events mean the route-opening quest step has actually completed, not merely started.
function recordProgress(s,event){if(!places.some(p=>p.accessRule?.kind==='story'&&p.accessRule.event===event))return false;ensure(s).progress[event]=true;return true;}
function visit(s,id){const p=find(id);if(!p||!state(s,p).accessible)return false;ensure(s).visited[p.id]=true;return true;}
function state(s,p){const m=ensure(s),visited=m.visited[p.id]===true,accessible=visited||p.accessRule?.kind!=='story'||m.progress[p.accessRule.event]===true;return {current:p.id===m.current,visited,unlocked:visited,accessible,known:visited||!!p.sect,label:visited?(p.mapName||p.name):(p.sect||p.mapName||p.name),accessHint:p.accessRule?.hint||''};}
function camera(v,w,h){const min=Math.max(w/1546,h/864),z=Math.min(min*2,Math.max(min,Number(v?.zoom)||min*1.35));return {zoom:z,x:Math.min(0,Math.max(w-1546*z,Number(v?.x)||0)),y:Math.min(0,Math.max(h-864*z,Number(v?.y)||0))};}
const api={places,find,ensure,visit,recordProgress,state,camera};if(typeof module!=='undefined')module.exports=api;else root.WangyouWorldMap=api;
})(globalThis);

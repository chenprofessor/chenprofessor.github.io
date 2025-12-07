// 三国人物数据
const sanguoCharacters = {
    "诸葛亮": {
        "name": "诸葛亮",
        "alsoKnownAs": "孔明、卧龙",
        "description": "字孔明，号卧龙，三国时期蜀汉丞相，杰出的政治家、军事家、文学家、发明家。被誉为智圣，是中国传统文化中忠臣与智者的代表人物。",
        "period": "东汉末年至三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "name": "刘备", "description": "诸葛亮辅佐刘备建立蜀汉政权"},
            {"type": "挚友", "name": "庞统", "description": "与诸葛亮并称为卧龙凤雏"},
            {"type": "对手", "name": "司马懿", "description": "多次与诸葛亮在北伐中交锋"},
            {"type": "儿子", "name": "诸葛瞻", "description": "诸葛亮之子，在绵竹之战中战死"}
        ],
        "achievements": [
            "提出隆中对战略规划，为刘备指明发展方向",
            "舌战群儒，促成孙刘联盟，取得赤壁之战胜利",
            "辅佐刘备攻占益州、汉中，建立蜀汉政权",
            "平定南中叛乱，七擒孟获",
            "五次北伐中原，试图恢复汉室",
            "发明木牛流马、连弩等军事器械",
            "撰写《出师表》等文学作品"
        ]
    },
    "曹操": {
        "name": "曹操",
        "alsoKnownAs": "孟德、阿瞒",
        "description": "字孟德，小字阿瞒，东汉末年杰出的政治家、军事家、文学家、书法家，三国中曹魏政权的奠基人。",
        "period": "东汉末年至三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "儿子", "name": "曹丕", "description": "曹魏第一位皇帝"},
            {"type": "儿子", "name": "曹植", "description": "著名文学家，与曹操、曹丕并称三曹"},
            {"type": "对手", "name": "刘备", "description": "长期与曹操对抗"},
            {"type": "对手", "name": "孙权", "description": "在赤壁之战中击败曹操"},
            {"type": "部下", "name": "郭嘉", "description": "曹操重要谋士"},
            {"type": "部下", "name": "夏侯惇", "description": "曹操亲信将领"}
        ],
        "achievements": [
            "在陈留起兵，参与讨伐董卓",
            "击败吕布，占据兖州、徐州等地",
            "官渡之战大败袁绍，统一北方",
            "实行屯田制，恢复北方经济",
            "挟天子以令诸侯，掌握东汉政权",
            "改革东汉弊政，唯才是举",
            "创作《观沧海》《龟虽寿》等诗歌作品"
        ]
    },
    "关羽": {
        "name": "关羽",
        "alsoKnownAs": "云长、关公",
        "description": "字云长，东汉末年名将，刘备的义弟，与张飞并称为万人敌。死后被民间尊为关公，被崇为武圣。",
        "period": "东汉末年至三国初期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "义兄", "name": "刘备", "description": "桃园三结义的兄长"},
            {"type": "义弟", "name": "张飞", "description": "桃园三结义的三弟"},
            {"type": "对手", "name": "曹操", "description": "曾短暂投降曹操，但最终回归刘备"},
            {"type": "对手", "name": "吕蒙", "description": "吕蒙白衣渡江，袭取荆州，导致关羽被杀"},
            {"type": "部下", "name": "周仓", "description": "关羽的贴身护卫"}
        ],
        "achievements": [
            "温酒斩华雄，初露锋芒",
            "斩颜良诛文丑，解白马之围",
            "千里走单骑，过五关斩六将，回归刘备",
            "水淹七军，生擒于禁，威震华夏",
            "镇守荆州多年，确保蜀汉东部安全"
        ]
    },
    "刘备": {
        "name": "刘备",
        "alsoKnownAs": "玄德",
        "description": "字玄德，西汉中山靖王刘胜之后，三国时期蜀汉开国皇帝，政治家。谥号昭烈皇帝，庙号烈祖。",
        "period": "东汉末年至三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "义弟", "name": "关羽", "description": "桃园三结义的二弟"},
            {"type": "义弟", "name": "张飞", "description": "桃园三结义的三弟"},
            {"type": "军师", "name": "诸葛亮", "description": "辅佐刘备建立蜀汉政权"},
            {"type": "对手", "name": "曹操", "description": "长期与刘备对抗"},
            {"type": "儿子", "name": "刘禅", "description": "蜀汉第二位皇帝"}
        ],
        "achievements": [
            "桃园三结义，招募关羽、张飞等猛将",
            "三顾茅庐，请诸葛亮出山辅佐",
            "联合孙权，取得赤壁之战胜利",
            "占据益州、汉中，建立蜀汉政权",
            "在成都称帝，国号汉"
        ]
    },
    "孙权": {
        "name": "孙权",
        "alsoKnownAs": "仲谋",
        "description": "字仲谋，三国时期孙吴的建立者，政治家、军事家。谥号大皇帝，庙号太祖。",
        "period": "东汉末年至三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "父亲", "name": "孙坚", "description": "东汉末年名将"},
            {"type": "兄长", "name": "孙策", "description": "奠定江东基业"},
            {"type": "对手", "name": "曹操", "description": "在赤壁之战中击败曹操"},
            {"type": "对手", "name": "刘备", "description": "曾联合抗曹，后反目成仇"},
            {"type": "部下", "name": "周瑜", "description": "赤壁之战的主要指挥者"},
            {"type": "部下", "name": "吕蒙", "description": "袭取荆州，擒杀关羽"}
        ],
        "achievements": [
            "继承父兄基业，稳定江东局势",
            "联合刘备，取得赤壁之战胜利",
            "派吕蒙袭取荆州，扩大领土",
            "派卫温到达夷洲（今台湾）",
            "在武昌称帝，国号吴"
        ]
    },
    "张飞": {
        "name": "张飞",
        "alsoKnownAs": "翼德",
        "description": "字翼德，东汉末年名将，刘备的义弟，与关羽并称为万人敌。勇猛无比，但性格暴躁。",
        "period": "东汉末年至三国初期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "义兄", "name": "刘备", "description": "桃园三结义的兄长"},
            {"type": "义兄", "name": "关羽", "description": "桃园三结义的二兄"},
            {"type": "对手", "name": "吕布", "description": "曾多次与吕布交锋"},
            {"type": "儿子", "name": "张苞", "description": "蜀汉将领"},
            {"type": "女儿", "name": "张皇后", "description": "刘禅的皇后"}
        ],
        "achievements": [
            "桃园三结义，跟随刘备征战天下",
            "在长坂坡当阳桥喝退曹军，吓死夏侯杰",
            "协助刘备攻取益州、汉中",
            "与马超、黄忠、关羽、赵云并称五虎上将"
        ]
    },
    "周瑜": {
        "name": "周瑜",
        "alsoKnownAs": "公瑾",
        "description": "字公瑾，东汉末年名将，东吴大都督，杰出的军事家、音乐家。容貌俊秀，精音律，江东有曲有误，周郎顾之语。",
        "period": "东汉末年",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "name": "孙权", "description": "周瑜辅佐孙权巩固江东"},
            {"type": "连襟", "name": "孙策", "description": "两人都娶了乔公的女儿"},
            {"type": "对手", "name": "曹操", "description": "在赤壁之战中击败曹操"},
            {"type": "部下", "name": "黄盖", "description": "赤壁之战中献苦肉计"},
            {"type": "对手", "name": "诸葛亮", "description": "与诸葛亮在赤壁之战中有合作也有竞争"}
        ],
        "achievements": [
            "协助孙策平定江东",
            "在赤壁之战中担任总指挥，大败曹军",
            "提出二分天下战略，计划占据荆州、益州",
            "培养了吕蒙、陆逊等后继人才"
        ]
    },
    "赵云": {
        "name": "赵云",
        "alsoKnownAs": "子龙",
        "description": "字子龙，东汉末年名将，蜀汉五虎上将之一。姿颜雄伟，武艺高强，被称为常胜将军。",
        "period": "东汉末年至三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "name": "刘备", "description": "赵云一生忠于刘备"},
            {"type": "同事", "name": "关羽", "description": "同为蜀汉五虎上将"},
            {"type": "同事", "name": "张飞", "description": "同为蜀汉五虎上将"},
            {"type": "对手", "name": "曹操", "description": "曾在曹操军中七进七出"}
        ],
        "achievements": [
            "单骑救主，在长坂坡曹军重围中救出刘禅",
            "截江夺阿斗，阻止孙夫人带走刘禅",
            "跟随刘备平定益州、汉中",
            "在箕谷之战中全身而退，保全蜀军实力"
        ]
    },
    "司马懿": {
        "name": "司马懿",
        "alsoKnownAs": "仲达",
        "description": "字仲达，三国时期曹魏权臣、军事家、政治家，西晋政权的奠基人。善于隐忍，最终掌握曹魏大权。",
        "period": "三国时期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "name": "曹操", "description": "司马懿初期为曹操效力"},
            {"type": "对手", "name": "诸葛亮", "description": "多次与诸葛亮在北伐中交锋"},
            {"type": "儿子", "name": "司马师", "description": "继承司马懿的权力"},
            {"type": "儿子", "name": "司马昭", "description": "进一步扩大司马氏权力"},
            {"type": "孙子", "name": "司马炎", "description": "西晋开国皇帝"}
        ],
        "achievements": [
            "成功抵御诸葛亮的北伐",
            "平定辽东公孙渊叛乱",
            "发动高平陵之变，控制曹魏政权",
            "奠定司马氏取代曹魏的基础"
        ]
    },
    "马超": {
        "name": "马超",
        "alsoKnownAs": "孟起",
        "description": "字孟起，东汉末年名将，蜀汉五虎上将之一。出身于凉州豪强马氏家族，勇猛善战，有锦马超之称。",
        "period": "东汉末年至三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "父亲", "name": "马腾", "description": "东汉末年凉州军阀"},
            {"type": "对手", "name": "曹操", "description": "曾联合韩遂反抗曹操"},
            {"type": "主公", "name": "刘备", "description": "马超最终投靠刘备"},
            {"type": "同事", "name": "关羽", "description": "同为蜀汉五虎上将"}
        ],
        "achievements": [
            "联合韩遂等关中诸侯反抗曹操",
            "在潼关之战中几乎杀死曹操",
            "投靠刘备后，参与攻取益州",
            "被封为骠骑将军，镇守汉中"
        ]
    }
};

// 导出数据
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = { sanguoCharacters };
}

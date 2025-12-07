// 三国人物本地数据（50个主要人物）
const sanguo_characters = {
    "诸葛亮": {
        "name": "诸葛亮",
        "alsoKnownAs": "孔明、卧龙",
        "description": "字孔明，号卧龙，三国时期蜀汉丞相，杰出的政治家、军事家、文学家、发明家。被誉为智圣，是中国传统文化中忠臣与智者的代表人物。",
        "period": "东汉末年至三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "related_character_name": "刘备", "description": "诸葛亮辅佐刘备建立蜀汉政权"},
            {"type": "挚友", "related_character_name": "庞统", "description": "与诸葛亮并称为卧龙凤雏"},
            {"type": "对手", "related_character_name": "司马懿", "description": "多次与诸葛亮在北伐中交锋"},
            {"type": "儿子", "related_character_name": "诸葛瞻", "description": "诸葛亮之子，在绵竹之战中战死"}
        ],
        "achievements": [
            {"content": "提出隆中对战略规划，为刘备指明发展方向"},
            {"content": "舌战群儒，促成孙刘联盟，取得赤壁之战胜利"},
            {"content": "辅佐刘备攻占益州、汉中，建立蜀汉政权"},
            {"content": "平定南中叛乱，七擒孟获"},
            {"content": "五次北伐中原，试图恢复汉室"},
            {"content": "发明木牛流马、连弩等军事器械"},
            {"content": "撰写《出师表》等文学作品"}
        ]
    },
    "曹操": {
        "name": "曹操",
        "alsoKnownAs": "孟德、阿瞒",
        "description": "字孟德，小字阿瞒，东汉末年杰出的政治家、军事家、文学家、书法家，三国中曹魏政权的奠基人。",
        "period": "东汉末年至三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "儿子", "related_character_name": "曹丕", "description": "曹魏第一位皇帝"},
            {"type": "儿子", "related_character_name": "曹植", "description": "著名文学家，与曹操、曹丕并称三曹"},
            {"type": "对手", "related_character_name": "刘备", "description": "长期与曹操对抗"},
            {"type": "对手", "related_character_name": "孙权", "description": "在赤壁之战中击败曹操"}
        ],
        "achievements": [
            {"content": "在陈留起兵，参与讨伐董卓"},
            {"content": "击败吕布，占据兖州、徐州等地"},
            {"content": "官渡之战大败袁绍，统一北方"},
            {"content": "实行屯田制，恢复北方经济"}
        ]
    },
    "关羽": {
        "name": "关羽",
        "alsoKnownAs": "云长、关公",
        "description": "字云长，东汉末年名将，刘备的义弟，与张飞并称为万人敌。死后被民间尊为关公，被崇为武圣。",
        "period": "东汉末年至三国初期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "义兄", "related_character_name": "刘备", "description": "桃园三结义的兄长"},
            {"type": "义弟", "related_character_name": "张飞", "description": "桃园三结义的三弟"},
            {"type": "对手", "related_character_name": "曹操", "description": "曾短暂投降曹操，但最终回归刘备"}
        ],
        "achievements": [
            {"content": "温酒斩华雄，初露锋芒"},
            {"content": "斩颜良诛文丑，解白马之围"},
            {"content": "千里走单骑，过五关斩六将"},
            {"content": "水淹七军，生擒于禁，威震华夏"}
        ]
    },
    "刘备": {
        "name": "刘备",
        "alsoKnownAs": "玄德",
        "description": "字玄德，西汉中山靖王刘胜之后，三国时期蜀汉开国皇帝，政治家。谥号昭烈皇帝，庙号烈祖。",
        "period": "东汉末年至三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "义弟", "related_character_name": "关羽", "description": "桃园三结义的二弟"},
            {"type": "义弟", "related_character_name": "张飞", "description": "桃园三结义的三弟"},
            {"type": "军师", "related_character_name": "诸葛亮", "description": "辅佐刘备建立蜀汉政权"}
        ],
        "achievements": [
            {"content": "桃园三结义，招募关羽、张飞等猛将"},
            {"content": "三顾茅庐，请诸葛亮出山辅佐"},
            {"content": "联合孙权，取得赤壁之战胜利"},
            {"content": "占据益州、汉中，建立蜀汉政权"}
        ]
    },
    "孙权": {
        "name": "孙权",
        "alsoKnownAs": "仲谋",
        "description": "字仲谋，三国时期孙吴的建立者，政治家、军事家。谥号大皇帝，庙号太祖。",
        "period": "东汉末年至三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "父亲", "related_character_name": "孙坚", "description": "东汉末年名将"},
            {"type": "兄长", "related_character_name": "孙策", "description": "奠定江东基业"},
            {"type": "对手", "related_character_name": "曹操", "description": "在赤壁之战中击败曹操"}
        ],
        "achievements": [
            {"content": "继承父兄基业，稳定江东局势"},
            {"content": "联合刘备，取得赤壁之战胜利"},
            {"content": "派吕蒙袭取荆州，扩大领土"},
            {"content": "在武昌称帝，国号吴"}
        ]
    },
    "张飞": {
        "name": "张飞",
        "alsoKnownAs": "翼德",
        "description": "字翼德，东汉末年名将，刘备的义弟，与关羽并称为万人敌。勇猛无比，但性格暴躁。",
        "period": "东汉末年至三国初期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "义兄", "related_character_name": "刘备", "description": "桃园三结义的兄长"},
            {"type": "义兄", "related_character_name": "关羽", "description": "桃园三结义的二兄"}
        ],
        "achievements": [
            {"content": "桃园三结义，跟随刘备征战天下"},
            {"content": "在长坂坡当阳桥喝退曹军，吓死夏侯杰"},
            {"content": "协助刘备攻取益州、汉中"}
        ]
    },
    "周瑜": {
        "name": "周瑜",
        "alsoKnownAs": "公瑾",
        "description": "字公瑾，东汉末年名将，东吴大都督，杰出的军事家、音乐家。容貌俊秀，精音律，江东有曲有误，周郎顾之语。",
        "period": "东汉末年",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "related_character_name": "孙权", "description": "周瑜辅佐孙权巩固江东"},
            {"type": "对手", "related_character_name": "曹操", "description": "在赤壁之战中击败曹操"}
        ],
        "achievements": [
            {"content": "协助孙策平定江东"},
            {"content": "在赤壁之战中担任总指挥，大败曹军"},
            {"content": "提出二分天下战略，计划占据荆州、益州"}
        ]
    },
    "赵云": {
        "name": "赵云",
        "alsoKnownAs": "子龙",
        "description": "字子龙，东汉末年名将，蜀汉五虎上将之一。姿颜雄伟，武艺高强，被称为常胜将军。",
        "period": "东汉末年至三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "related_character_name": "刘备", "description": "赵云一生忠于刘备"},
            {"type": "同事", "related_character_name": "关羽", "description": "同为蜀汉五虎上将"}
        ],
        "achievements": [
            {"content": "单骑救主，在长坂坡曹军重围中救出刘禅"},
            {"content": "截江夺阿斗，阻止孙夫人带走刘禅"},
            {"content": "跟随刘备平定益州、汉中"}
        ]
    },
    "司马懿": {
        "name": "司马懿",
        "alsoKnownAs": "仲达",
        "description": "字仲达，三国时期曹魏权臣、军事家、政治家，西晋政权的奠基人。善于隐忍，最终掌握曹魏大权。",
        "period": "三国时期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "related_character_name": "曹操", "description": "司马懿初期为曹操效力"},
            {"type": "对手", "related_character_name": "诸葛亮", "description": "多次与诸葛亮在北伐中交锋"}
        ],
        "achievements": [
            {"content": "成功抵御诸葛亮的北伐"},
            {"content": "平定辽东公孙渊叛乱"},
            {"content": "发动高平陵之变，控制曹魏政权"}
        ]
    },
    "马超": {
        "name": "马超",
        "alsoKnownAs": "孟起",
        "description": "字孟起，东汉末年名将，蜀汉五虎上将之一。出身于凉州豪强马氏家族，勇猛善战，有锦马超之称。",
        "period": "东汉末年至三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "父亲", "related_character_name": "马腾", "description": "东汉末年凉州军阀"},
            {"type": "对手", "related_character_name": "曹操", "description": "曾联合韩遂反抗曹操"}
        ],
        "achievements": [
            {"content": "联合韩遂等关中诸侯反抗曹操"},
            {"content": "在潼关之战中几乎杀死曹操"},
            {"content": "投靠刘备后，参与攻取益州"}
        ]
    },
    "黄忠": {
        "name": "黄忠",
        "alsoKnownAs": "汉升",
        "description": "字汉升，东汉末年名将，蜀汉五虎上将之一。老当益壮，武艺高强。",
        "period": "东汉末年至三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "related_character_name": "刘备", "description": "黄忠为刘备效力"},
            {"type": "同事", "related_character_name": "关羽", "description": "同为蜀汉五虎上将"}
        ],
        "achievements": [
            {"content": "在定军山之战中斩杀夏侯渊"},
            {"content": "跟随刘备攻取益州、汉中"},
            {"content": "协助刘备建立蜀汉政权"}
        ]
    },
    "魏延": {
        "name": "魏延",
        "alsoKnownAs": "文长",
        "description": "字文长，三国时期蜀汉名将。勇猛善战，但性格高傲。",
        "period": "东汉末年至三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "related_character_name": "刘备", "description": "魏延为刘备效力"},
            {"type": "对手", "related_character_name": "诸葛亮", "description": "与诸葛亮在军事战略上有分歧"}
        ],
        "achievements": [
            {"content": "跟随刘备入蜀，战功卓著"},
            {"content": "镇守汉中十余年，确保蜀汉北方安全"},
            {"content": "参与诸葛亮的北伐战争"}
        ]
    },
    "姜维": {
        "name": "姜维",
        "alsoKnownAs": "伯约",
        "description": "字伯约，三国时期蜀汉名将。诸葛亮的传人，继承了诸葛亮的北伐事业。",
        "period": "三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "师父", "related_character_name": "诸葛亮", "description": "诸葛亮收姜维为徒"},
            {"type": "主公", "related_character_name": "刘禅", "description": "姜维辅佐刘禅"}
        ],
        "achievements": [
            {"content": "继承诸葛亮遗志，继续北伐曹魏"},
            {"content": "在洮西之战中大败魏军"},
            {"content": "发明连弩，改进军事器械"}
        ]
    },
    "邓艾": {
        "name": "邓艾",
        "alsoKnownAs": "士载",
        "description": "字士载，三国时期曹魏名将。足智多谋，善于用兵。",
        "period": "三国时期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "related_character_name": "司马昭", "description": "邓艾为司马昭效力"},
            {"type": "对手", "related_character_name": "姜维", "description": "多次与姜维交战"}
        ],
        "achievements": [
            {"content": "偷渡阴平，奇袭成都，灭亡蜀汉"},
            {"content": "在淮南之战中击败诸葛诞"},
            {"content": "在与姜维的战争中多次获胜"}
        ]
    },
    "钟会": {
        "name": "钟会",
        "alsoKnownAs": "士季",
        "description": "字士季，三国时期曹魏权臣、军事家。才华横溢，但野心勃勃。",
        "period": "三国时期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "related_character_name": "司马昭", "description": "钟会为司马昭效力"},
            {"type": "同事", "related_character_name": "邓艾", "description": "共同灭亡蜀汉"}
        ],
        "achievements": [
            {"content": "协助司马昭平定淮南叛乱"},
            {"content": "作为主帅率领魏军伐蜀"},
            {"content": "与邓艾一起灭亡蜀汉"}
        ]
    },
    "吕蒙": {
        "name": "吕蒙",
        "alsoKnownAs": "子明",
        "description": "字子明，三国时期东吴名将。勇猛善战，后发奋读书，成为文武双全的将领。",
        "period": "东汉末年至三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "related_character_name": "孙权", "description": "吕蒙为孙权效力"},
            {"type": "对手", "related_character_name": "关羽", "description": "吕蒙白衣渡江，袭取荆州，导致关羽被杀"}
        ],
        "achievements": [
            {"content": "白衣渡江，袭取荆州，擒杀关羽"},
            {"content": "在逍遥津之战中保护孙权安全撤退"},
            {"content": "接替鲁肃镇守陆口"}
        ]
    },
    "陆逊": {
        "name": "陆逊",
        "alsoKnownAs": "伯言",
        "description": "字伯言，三国时期东吴名将、政治家。出将入相，是东吴的重要人物。",
        "period": "三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "related_character_name": "孙权", "description": "陆逊为孙权效力"},
            {"type": "对手", "related_character_name": "刘备", "description": "在夷陵之战中击败刘备"}
        ],
        "achievements": [
            {"content": "在夷陵之战中火烧连营，大败刘备"},
            {"content": "在石亭之战中击败曹休"},
            {"content": "担任东吴丞相，辅佐孙权治理国家"}
        ]
    },
    "甘宁": {
        "name": "甘宁",
        "alsoKnownAs": "兴霸",
        "description": "字兴霸，三国时期东吴名将。勇猛善战，有锦帆贼之称。",
        "period": "东汉末年至三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "related_character_name": "孙权", "description": "甘宁为孙权效力"},
            {"type": "同事", "related_character_name": "吕蒙", "description": "共同为东吴效力"}
        ],
        "achievements": [
            {"content": "在濡须口之战中百骑劫曹营"},
            {"content": "跟随孙权攻取江夏，斩杀黄祖"},
            {"content": "在合肥之战中保护孙权安全撤退"}
        ]
    },
    "太史慈": {
        "name": "太史慈",
        "alsoKnownAs": "子义",
        "description": "字子义，东汉末年名将。武艺高强，箭术精湛。",
        "period": "东汉末年",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "related_character_name": "孙策", "description": "太史慈为孙策效力"},
            {"type": "主公", "related_character_name": "孙权", "description": "孙策死后，太史慈继续为孙权效力"}
        ],
        "achievements": [
            {"content": "协助孙策平定江东"},
            {"content": "在神亭岭之战中与孙策大战"},
            {"content": "担任建昌都尉，抵御刘表军队"}
        ]
    },
    "鲁肃": {
        "name": "鲁肃",
        "alsoKnownAs": "子敬",
        "description": "字子敬，东汉末年杰出的战略家、外交家，东吴大都督。为人忠厚，有远见卓识。",
        "period": "东汉末年至三国初期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "related_character_name": "孙权", "description": "鲁肃为孙权效力"},
            {"type": "盟友", "related_character_name": "诸葛亮", "description": "共同促成孙刘联盟"}
        ],
        "achievements": [
            {"content": "提出榻上策，为孙权规划发展方向"},
            {"content": "促成孙刘联盟，共同抵抗曹操"},
            {"content": "接替周瑜镇守陆口，维护孙刘联盟"}
        ]
    },
    "吕布": {
        "name": "吕布",
        "alsoKnownAs": "奉先",
        "description": "字奉先，东汉末年名将，以勇武闻名，号称飞将。但反复无常，有三姓家奴之称。",
        "period": "东汉末年",
        "affiliation": "独立",
        "relationships": [
            {"type": "义父", "related_character_name": "丁原", "description": "吕布曾为丁原义子"},
            {"type": "义父", "related_character_name": "董卓", "description": "吕布杀死丁原后，认董卓为义父"},
            {"type": "对手", "related_character_name": "曹操", "description": "最终被曹操击败并杀害"}
        ],
        "achievements": [
            {"content": "诛杀董卓，为民除害"},
            {"content": "辕门射戟，化解刘备与袁术的矛盾"},
            {"content": "在虎牢关前大战刘关张"}
        ]
    },
    "袁绍": {
        "name": "袁绍",
        "alsoKnownAs": "本初",
        "description": "字本初，东汉末年群雄之一，出身于四世三公的袁氏家族，势力强大。",
        "period": "东汉末年",
        "affiliation": "河北",
        "relationships": [
            {"type": "弟弟", "related_character_name": "袁术", "description": "袁绍之弟，同样是东汉末年群雄之一"},
            {"type": "对手", "related_character_name": "曹操", "description": "在官渡之战中被曹操击败"}
        ],
        "achievements": [
            {"content": "占据冀州、幽州、并州、青州，成为北方最大的割据势力"},
            {"content": "成为讨伐董卓的盟主"},
            {"content": "在界桥之战中击败公孙瓒"}
        ]
    },
    "袁术": {
        "name": "袁术",
        "alsoKnownAs": "公路",
        "description": "字公路，东汉末年群雄之一，袁绍的弟弟，出身于四世三公的袁氏家族。",
        "period": "东汉末年",
        "affiliation": "淮南",
        "relationships": [
            {"type": "兄长", "related_character_name": "袁绍", "description": "袁术之兄，同样是东汉末年群雄之一"},
            {"type": "对手", "related_character_name": "曹操", "description": "最终被曹操击败"}
        ],
        "achievements": [
            {"content": "占据淮南地区，势力强大"},
            {"content": "在扬州称帝，国号仲家"},
            {"content": "曾经控制过汉献帝"}
        ]
    },
    "刘表": {
        "name": "刘表",
        "alsoKnownAs": "景升",
        "description": "字景升，东汉末年群雄之一，荆州牧。为人儒雅，但缺乏进取心。",
        "period": "东汉末年",
        "affiliation": "荆州",
        "relationships": [
            {"type": "儿子", "related_character_name": "刘琮", "description": "刘表死后，刘琮投降曹操"},
            {"type": "儿子", "related_character_name": "刘琦", "description": "刘表长子，后投靠刘备"}
        ],
        "achievements": [
            {"content": "单骑入荆州，稳定局势"},
            {"content": "占据荆州，成为南方最大的割据势力之一"},
            {"content": "兴办教育，重视文化发展"}
        ]
    },
    "刘璋": {
        "name": "刘璋",
        "alsoKnownAs": "季玉",
        "description": "字季玉，东汉末年益州牧，刘焉之子。性格懦弱，缺乏统治才能。",
        "period": "东汉末年至三国初期",
        "affiliation": "益州",
        "relationships": [
            {"type": "父亲", "related_character_name": "刘焉", "description": "东汉末年益州牧，刘璋之父"},
            {"type": "盟友", "related_character_name": "刘备", "description": "刘璋邀请刘备入蜀，最终被刘备取代"}
        ],
        "achievements": [
            {"content": "继承父业，统治益州"},
            {"content": "在益州维持相对稳定的局面"},
            {"content": "与张鲁争夺汉中"}
        ]
    },
    "董卓": {
        "name": "董卓",
        "alsoKnownAs": "仲颖",
        "description": "字仲颖，东汉末年权臣，凉州军阀。为人残暴，专权乱政，导致东汉王朝名存实亡。",
        "period": "东汉末年",
        "affiliation": "凉州",
        "relationships": [
            {"type": "义子", "related_character_name": "吕布", "description": "最终被吕布所杀"},
            {"type": "对手", "related_character_name": "袁绍", "description": "袁绍是讨伐董卓的盟主"}
        ],
        "achievements": [
            {"content": "率军进入洛阳，控制朝廷"},
            {"content": "废黜少帝刘辩，立献帝刘协"},
            {"content": "迁都长安，烧毁洛阳"}
        ]
    },
    "孙策": {
        "name": "孙策",
        "alsoKnownAs": "伯符",
        "description": "字伯符，东汉末年名将，孙权之兄，江东基业的奠基人。人称小霸王。",
        "period": "东汉末年",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "父亲", "related_character_name": "孙坚", "description": "东汉末年名将，孙策之父"},
            {"type": "弟弟", "related_character_name": "孙权", "description": "孙策死后，孙权继承江东基业"}
        ],
        "achievements": [
            {"content": "用传国玉玺换取精兵，开始创业"},
            {"content": "平定江东六郡，奠定东吴基础"},
            {"content": "与曹操、袁绍等诸侯结盟"}
        ]
    },
    "孙坚": {
        "name": "孙坚",
        "alsoKnownAs": "文台",
        "description": "字文台，东汉末年名将，孙策、孙权之父。勇猛善战，有江东猛虎之称。",
        "period": "东汉末年",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "儿子", "related_character_name": "孙策", "description": "孙坚长子，江东基业的奠基人"},
            {"type": "儿子", "related_character_name": "孙权", "description": "孙坚次子，孙吴的建立者"}
        ],
        "achievements": [
            {"content": "参与讨伐董卓，表现勇猛"},
            {"content": "斩杀华雄，威震天下"},
            {"content": "占据江东部分地区，为子孙奠定基础"}
        ]
    },
    "夏侯惇": {
        "name": "夏侯惇",
        "alsoKnownAs": "元让",
        "description": "字元让，东汉末年名将，曹魏开国元勋。勇猛善战，深得曹操信任。",
        "period": "东汉末年至三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "related_character_name": "曹操", "description": "夏侯惇一生忠于曹操"},
            {"type": "族弟", "related_character_name": "夏侯渊", "description": "曹魏名将，夏侯惇的族弟"}
        ],
        "achievements": [
            {"content": "参与讨伐董卓，表现勇猛"},
            {"content": "在濮阳之战中受伤，失去左眼"},
            {"content": "担任曹魏大将军，总领军事"}
        ]
    },
    "夏侯渊": {
        "name": "夏侯渊",
        "alsoKnownAs": "妙才",
        "description": "字妙才，东汉末年名将，曹魏开国元勋。善于用兵，速度快，有典军校尉之称。",
        "period": "东汉末年至三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "related_character_name": "曹操", "description": "夏侯渊为曹操效力"},
            {"type": "族兄", "related_character_name": "夏侯惇", "description": "曹魏名将，夏侯渊的族兄"}
        ],
        "achievements": [
            {"content": "平定凉州，击败马超、韩遂等"},
            {"content": "镇守汉中，抵御蜀汉军队"},
            {"content": "在定军山之战中被黄忠斩杀"}
        ]
    },
    "张辽": {
        "name": "张辽",
        "alsoKnownAs": "文远",
        "description": "字文远，东汉末年名将，曹魏五子良将之一。原为吕布部将，后投降曹操。",
        "period": "东汉末年至三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "related_character_name": "曹操", "description": "张辽为曹操效力"},
            {"type": "同事", "related_character_name": "乐进", "description": "同为曹魏五子良将"}
        ],
        "achievements": [
            {"content": "在合肥之战中以八百人击败孙权十万大军"},
            {"content": "威震逍遥津，吓得江东小儿不敢夜啼"},
            {"content": "跟随曹操平定北方"}
        ]
    },
    "乐进": {
        "name": "乐进",
        "alsoKnownAs": "文谦",
        "description": "字文谦，东汉末年名将，曹魏五子良将之一。勇猛善战，每战先登。",
        "period": "东汉末年至三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "related_character_name": "曹操", "description": "乐进为曹操效力"},
            {"type": "同事", "related_character_name": "张辽", "description": "同为曹魏五子良将"}
        ],
        "achievements": [
            {"content": "跟随曹操讨伐董卓、吕布等"},
            {"content": "在官渡之战中斩杀淳于琼"},
            {"content": "参与合肥之战，击败孙权"}
        ]
    },
    "于禁": {
        "name": "于禁",
        "alsoKnownAs": "文则",
        "description": "字文则，东汉末年名将，曹魏五子良将之一。善于治军，深得曹操信任。",
        "period": "东汉末年至三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "related_character_name": "曹操", "description": "于禁为曹操效力"},
            {"type": "对手", "related_character_name": "关羽", "description": "在襄樊之战中被关羽击败并投降"}
        ],
        "achievements": [
            {"content": "跟随曹操讨伐吕布、袁绍等"},
            {"content": "在宛城之战中稳定军心"},
            {"content": "担任曹魏左将军，假节钺"}
        ]
    },
    "张郃": {
        "name": "张郃",
        "alsoKnownAs": "儁乂",
        "description": "字儁乂，东汉末年名将，曹魏五子良将之一。原为袁绍部将，后投降曹操。",
        "period": "东汉末年至三国时期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "related_character_name": "曹操", "description": "张郃为曹操效力"},
            {"type": "对手", "related_character_name": "诸葛亮", "description": "多次与诸葛亮交战"}
        ],
        "achievements": [
            {"content": "在官渡之战中投降曹操"},
            {"content": "跟随曹操平定北方"},
            {"content": "在街亭之战中击败马谡"}
        ]
    },
    "徐晃": {
        "name": "徐晃",
        "alsoKnownAs": "公明",
        "description": "字公明，东汉末年名将，曹魏五子良将之一。原为杨奉部将，后投降曹操。",
        "period": "东汉末年至三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "related_character_name": "曹操", "description": "徐晃为曹操效力"},
            {"type": "对手", "related_character_name": "关羽", "description": "在襄樊之战中击败关羽"}
        ],
        "achievements": [
            {"content": "跟随曹操讨伐吕布、袁绍等"},
            {"content": "在襄樊之战中击败关羽，解樊城之围"},
            {"content": "治军严谨，被曹操称为周亚夫之风"}
        ]
    },
    "庞统": {
        "name": "庞统",
        "alsoKnownAs": "士元、凤雏",
        "description": "字士元，号凤雏，东汉末年名将，刘备的重要谋士。与诸葛亮并称为卧龙凤雏。",
        "period": "东汉末年",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "related_character_name": "刘备", "description": "庞统为刘备效力"},
            {"type": "挚友", "related_character_name": "诸葛亮", "description": "与庞统并称为卧龙凤雏"}
        ],
        "achievements": [
            {"content": "向刘备提出取益州的战略"},
            {"content": "在进取益州的过程中阵亡于落凤坡"},
            {"content": "帮助刘备制定了许多重要决策"}
        ]
    },
    "法正": {
        "name": "法正",
        "alsoKnownAs": "孝直",
        "description": "字孝直，东汉末年名将，刘备的重要谋士。善于奇谋，深受刘备信任。",
        "period": "东汉末年至三国初期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "related_character_name": "刘备", "description": "法正为刘备效力"},
            {"type": "同事", "related_character_name": "诸葛亮", "description": "同为刘备的重要谋士"}
        ],
        "achievements": [
            {"content": "帮助刘备攻取益州"},
            {"content": "在定军山之战中献计斩杀夏侯渊"},
            {"content": "制定《蜀科》，规范蜀汉法律"}
        ]
    },
    "徐庶": {
        "name": "徐庶",
        "alsoKnownAs": "元直",
        "description": "字元直，东汉末年名士，刘备的早期谋士。后被迫前往曹营，但终身不为曹操献一策。",
        "period": "东汉末年",
        "affiliation": "蜀汉/曹魏",
        "relationships": [
            {"type": "主公", "related_character_name": "刘备", "description": "徐庶为刘备效力"},
            {"type": "推荐", "related_character_name": "诸葛亮", "description": "徐庶向刘备推荐了诸葛亮"}
        ],
        "achievements": [
            {"content": "帮助刘备多次击败曹军"},
            {"content": "向刘备推荐了诸葛亮"},
            {"content": "在曹营中保持了对刘备的忠诚"}
        ]
    },
    "马谡": {
        "name": "马谡",
        "alsoKnownAs": "幼常",
        "description": "字幼常，三国时期蜀汉官员、将领。诸葛亮的参军，因失街亭被诸葛亮斩杀。",
        "period": "三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "related_character_name": "诸葛亮", "description": "马谡为诸葛亮效力"},
            {"type": "兄长", "related_character_name": "马良", "description": "蜀汉官员，马谡的兄长"}
        ],
        "achievements": [
            {"content": "向诸葛亮提出攻心为上的策略，帮助平定南中"},
            {"content": "参与诸葛亮的北伐战争"},
            {"content": "担任蜀汉参军，为诸葛亮出谋划策"}
        ]
    },
    "马良": {
        "name": "马良",
        "alsoKnownAs": "季常",
        "description": "字季常，三国时期蜀汉官员。马谡的兄长，因眉毛中有白毛，人称白眉马良。",
        "period": "三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "related_character_name": "刘备", "description": "马良为刘备效力"},
            {"type": "弟弟", "related_character_name": "马谡", "description": "蜀汉官员，马良的弟弟"}
        ],
        "achievements": [
            {"content": "帮助刘备协调与东吴的关系"},
            {"content": "参与夷陵之战，为刘备出谋划策"},
            {"content": "担任蜀汉侍中，辅佐刘备"}
        ]
    },
    "蒋琬": {
        "name": "蒋琬",
        "alsoKnownAs": "公琰",
        "description": "字公琰，三国时期蜀汉政治家。诸葛亮死后，蒋琬接替其职位，继续辅佐刘禅。",
        "period": "三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "related_character_name": "刘禅", "description": "蒋琬辅佐刘禅"},
            {"type": "同事", "related_character_name": "费祎", "description": "同为蜀汉重臣"}
        ],
        "achievements": [
            {"content": "接替诸葛亮担任丞相，稳定蜀汉局势"},
            {"content": "制定休养生息的政策，恢复蜀汉国力"},
            {"content": "计划从水路进攻曹魏，但未能实施"}
        ]
    },
    "费祎": {
        "name": "费祎",
        "alsoKnownAs": "文伟",
        "description": "字文伟，三国时期蜀汉政治家。蒋琬死后，费祎接替其职位，继续辅佐刘禅。",
        "period": "三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "related_character_name": "刘禅", "description": "费祎辅佐刘禅"},
            {"type": "同事", "related_character_name": "蒋琬", "description": "同为蜀汉重臣"}
        ],
        "achievements": [
            {"content": "接替蒋琬担任丞相，继续稳定蜀汉局势"},
            {"content": "与东吴保持友好关系"},
            {"content": "多次出使东吴，表现出色"}
        ]
    },
    "董允": {
        "name": "董允",
        "alsoKnownAs": "休昭",
        "description": "字休昭，三国时期蜀汉官员。诸葛亮在《出师表》中推荐的贤臣之一。",
        "period": "三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "related_character_name": "刘禅", "description": "董允辅佐刘禅"},
            {"type": "同事", "related_character_name": "蒋琬", "description": "同为蜀汉重臣"}
        ],
        "achievements": [
            {"content": "担任黄门侍郎，负责宫廷事务"},
            {"content": "阻止刘禅扩充后宫，维护宫廷秩序"},
            {"content": "与蒋琬、费祎并称为蜀汉四相"}
        ]
    },
    "诸葛瑾": {
        "name": "诸葛瑾",
        "alsoKnownAs": "子瑜",
        "description": "字子瑜，三国时期东吴官员、将领。诸葛亮的兄长，为人忠厚，深受孙权信任。",
        "period": "三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "related_character_name": "孙权", "description": "诸葛瑾为孙权效力"},
            {"type": "弟弟", "related_character_name": "诸葛亮", "description": "蜀汉丞相，诸葛瑾的弟弟"}
        ],
        "achievements": [
            {"content": "担任东吴大将军，总领军事"},
            {"content": "多次出使蜀汉，维护吴蜀联盟"},
            {"content": "在石亭之战中击败曹休"}
        ]
    },
    "诸葛恪": {
        "name": "诸葛恪",
        "alsoKnownAs": "元逊",
        "description": "字元逊，三国时期东吴权臣、将领。诸葛瑾的儿子，诸葛亮的侄子。",
        "period": "三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "父亲", "related_character_name": "诸葛瑾", "description": "东吴官员，诸葛恪的父亲"},
            {"type": "主公", "related_character_name": "孙亮", "description": "诸葛恪辅佐孙亮"}
        ],
        "achievements": [
            {"content": "在东兴之战中击败魏军"},
            {"content": "担任东吴太傅，掌握朝政大权"},
            {"content": "兴兵伐魏，但遭遇失败"}
        ]
    },
    "陆抗": {
        "name": "陆抗",
        "alsoKnownAs": "幼节",
        "description": "字幼节，三国时期东吴名将。陆逊的儿子，被誉为东吴最后的名将。",
        "period": "三国后期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "父亲", "related_character_name": "陆逊", "description": "东吴名将，陆抗的父亲"},
            {"type": "对手", "related_character_name": "羊祜", "description": "西晋名将，与陆抗对峙"}
        ],
        "achievements": [
            {"content": "镇守西陵，抵御西晋军队"},
            {"content": "在西陵之战中击败晋军"},
            {"content": "多次上书孙皓，建议改善政治，但未被采纳"}
        ]
    },
    "羊祜": {
        "name": "羊祜",
        "alsoKnownAs": "叔子",
        "description": "字叔子，西晋开国元勋，著名战略家、政治家、文学家。",
        "period": "三国后期至西晋",
        "affiliation": "西晋",
        "relationships": [
            {"type": "对手", "related_character_name": "陆抗", "description": "东吴名将，与羊祜对峙"},
            {"type": "主公", "related_character_name": "司马炎", "description": "羊祜为司马炎效力"}
        ],
        "achievements": [
            {"content": "镇守襄阳，为灭吴做准备"},
            {"content": "与陆抗对峙，保持和平局面"},
            {"content": "向司马炎提出了灭吴的战略规划"}
        ]
    },
    "杜预": {
        "name": "杜预",
        "alsoKnownAs": "元凯",
        "description": "字元凯，西晋开国元勋，著名政治家、军事家、学者。",
        "period": "三国后期至西晋",
        "affiliation": "西晋",
        "relationships": [
            {"type": "主公", "related_character_name": "司马炎", "description": "杜预为司马炎效力"},
            {"type": "同事", "related_character_name": "王濬", "description": "同为西晋灭吴的主要将领"}
        ],
        "achievements": [
            {"content": "参与制定灭吴计划"},
            {"content": "率领军队攻占江陵，灭亡东吴"},
            {"content": "著有《春秋左氏经传集解》等学术著作"}
        ]
    },
    "王濬": {
        "name": "王濬",
        "alsoKnownAs": "士治",
        "description": "字士治，西晋名将。擅长水军作战，在灭吴之战中立下赫赫战功。",
        "period": "三国后期至西晋",
        "affiliation": "西晋",
        "relationships": [
            {"type": "主公", "related_character_name": "司马炎", "description": "王濬为司马炎效力"},
            {"type": "同事", "related_character_name": "杜预", "description": "同为西晋灭吴的主要将领"}
        ],
        "achievements": [
            {"content": "建造楼船，训练水军"},
            {"content": "率领水军沿长江而下，灭亡东吴"},
            {"content": "在灭吴之战中立下赫赫战功"}
        ]
    },
    "刘禅": {
        "name": "刘禅",
        "alsoKnownAs": "公嗣、阿斗",
        "description": "字公嗣，小字阿斗，三国时期蜀汉第二位皇帝。刘备的儿子，在位四十一年。",
        "period": "三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "父亲", "related_character_name": "刘备", "description": "刘禅是刘备的儿子"},
            {"type": "军师", "related_character_name": "诸葛亮", "description": "诸葛亮辅佐刘禅"}
        ],
        "achievements": [
            {"content": "继承刘备皇位，维持蜀汉政权"},
            {"content": "在诸葛亮的辅佐下，发展蜀汉经济"},
            {"content": "在蜀汉灭亡后，保全自身及蜀汉宗室"}
        ]
    },
    "曹丕": {
        "name": "曹丕",
        "alsoKnownAs": "子桓",
        "description": "字子桓，三国时期曹魏第一位皇帝。曹操的儿子，文学家，与曹操、曹植并称三曹。",
        "period": "三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "父亲", "related_character_name": "曹操", "description": "曹丕是曹操的儿子"},
            {"type": "弟弟", "related_character_name": "曹植", "description": "曹丕是曹植的哥哥"}
        ],
        "achievements": [
            {"content": "继承曹操魏王之位"},
            {"content": "逼迫汉献帝禅位，建立曹魏政权"},
            {"content": "推行九品中正制，完善选官制度"},
            {"content": "创作《典论》等文学作品"}
        ]
    },
    "曹植": {
        "name": "曹植",
        "alsoKnownAs": "子建",
        "description": "字子建，三国时期曹魏著名文学家。曹操的儿子，与曹操、曹丕并称三曹。",
        "period": "三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "父亲", "related_character_name": "曹操", "description": "曹植是曹操的儿子"},
            {"type": "哥哥", "related_character_name": "曹丕", "description": "曹植是曹丕的弟弟"}
        ],
        "achievements": [
            {"content": "创作《洛神赋》《白马篇》等文学作品"},
            {"content": "在文学史上占有重要地位"},
            {"content": "被称为建安之杰"}
        ]
    },
    "孙亮": {
        "name": "孙亮",
        "alsoKnownAs": "子明",
        "description": "字子明，三国时期东吴第二位皇帝。孙权的儿子，在位六年。",
        "period": "三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "父亲", "related_character_name": "孙权", "description": "孙亮是孙权的儿子"},
            {"type": "臣子", "related_character_name": "孙綝", "description": "孙綝专权，废黜孙亮"}
        ],
        "achievements": [
            {"content": "继承孙权皇位"},
            {"content": "试图除掉孙綝，失败被废"}
        ]
    },
    "孙休": {
        "name": "孙休",
        "alsoKnownAs": "子烈",
        "description": "字子烈，三国时期东吴第三位皇帝。孙权的儿子，在位六年。",
        "period": "三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "父亲", "related_character_name": "孙权", "description": "孙休是孙权的儿子"},
            {"type": "臣子", "related_character_name": "张布", "description": "张布辅佐孙休"}
        ],
        "achievements": [
            {"content": "除掉孙綝，夺回政权"},
            {"content": "推行教育，发展文化"},
            {"content": "制定法律，稳定社会"}
        ]
    },
    "孙皓": {
        "name": "孙皓",
        "alsoKnownAs": "元宗",
        "description": "字元宗，三国时期东吴最后一位皇帝。孙和的儿子，在位十六年。",
        "period": "三国后期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "父亲", "related_character_name": "孙和", "description": "孙皓是孙和的儿子"},
            {"type": "臣子", "related_character_name": "陆抗", "description": "陆抗辅佐孙皓"}
        ],
        "achievements": [
            {"content": "继承皇位，初期励精图治"},
            {"content": "后来变得残暴，导致东吴灭亡"},
            {"content": "在西晋灭亡东吴后，投降西晋"}
        ]
    },
    "司马炎": {
        "name": "司马炎",
        "alsoKnownAs": "安世",
        "description": "字安世，西晋开国皇帝。司马懿的孙子，司马昭的儿子。",
        "period": "三国后期至西晋",
        "affiliation": "西晋",
        "relationships": [
            {"type": "祖父", "related_character_name": "司马懿", "description": "司马炎是司马懿的孙子"},
            {"type": "父亲", "related_character_name": "司马昭", "description": "司马炎是司马昭的儿子"}
        ],
        "achievements": [
            {"content": "逼迫魏元帝禅位，建立西晋政权"},
            {"content": "灭亡东吴，统一中国"},
            {"content": "推行太康之治，发展经济"}
        ]
    },
    "司马昭": {
        "name": "司马昭",
        "alsoKnownAs": "子上",
        "description": "字子上，三国时期曹魏权臣。司马懿的儿子，司马师的弟弟。",
        "period": "三国后期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "父亲", "related_character_name": "司马懿", "description": "司马昭是司马懿的儿子"},
            {"type": "哥哥", "related_character_name": "司马师", "description": "司马昭是司马师的弟弟"}
        ],
        "achievements": [
            {"content": "继承司马师的权力，掌握曹魏政权"},
            {"content": "灭亡蜀汉，扩大领土"},
            {"content": "为司马炎建立西晋奠定基础"}
        ]
    },
    "司马师": {
        "name": "司马师",
        "alsoKnownAs": "子元",
        "description": "字子元，三国时期曹魏权臣。司马懿的儿子，司马昭的哥哥。",
        "period": "三国后期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "父亲", "related_character_name": "司马懿", "description": "司马师是司马懿的儿子"},
            {"type": "弟弟", "related_character_name": "司马昭", "description": "司马师是司马昭的哥哥"}
        ],
        "achievements": [
            {"content": "继承司马懿的权力，掌握曹魏政权"},
            {"content": "平定淮南叛乱"},
            {"content": "废黜魏帝曹芳，另立曹髦"}
        ]
    }
};
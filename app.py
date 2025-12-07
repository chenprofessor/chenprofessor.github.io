from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///sanguo.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

# 定义数据模型
class Character(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), unique=True, nullable=False)
    also_known_as = db.Column(db.String(100))
    description = db.Column(db.Text)
    period = db.Column(db.String(50))
    affiliation = db.Column(db.String(50))
    relationships = db.relationship('Relationship', backref='character', lazy=True)
    achievements = db.relationship('Achievement', backref='character', lazy=True)

class Relationship(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    type = db.Column(db.String(50))
    related_character_name = db.Column(db.String(50))
    description = db.Column(db.Text)
    character_id = db.Column(db.Integer, db.ForeignKey('character.id'))

class Achievement(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    content = db.Column(db.Text)
    character_id = db.Column(db.Integer, db.ForeignKey('character.id'))

# 初始化数据库
with app.app_context():
    db.create_all()

# 50个三国人物数据
sanguo_characters = {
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
            {"type": "对手", "name": "孙权", "description": "在赤壁之战中击败曹操"}
        ],
        "achievements": [
            "在陈留起兵，参与讨伐董卓",
            "击败吕布，占据兖州、徐州等地",
            "官渡之战大败袁绍，统一北方",
            "实行屯田制，恢复北方经济"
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
            {"type": "对手", "name": "曹操", "description": "曾短暂投降曹操，但最终回归刘备"}
        ],
        "achievements": [
            "温酒斩华雄，初露锋芒",
            "斩颜良诛文丑，解白马之围",
            "千里走单骑，过五关斩六将",
            "水淹七军，生擒于禁，威震华夏"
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
            {"type": "军师", "name": "诸葛亮", "description": "辅佐刘备建立蜀汉政权"}
        ],
        "achievements": [
            "桃园三结义，招募关羽、张飞等猛将",
            "三顾茅庐，请诸葛亮出山辅佐",
            "联合孙权，取得赤壁之战胜利",
            "占据益州、汉中，建立蜀汉政权"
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
            {"type": "对手", "name": "曹操", "description": "在赤壁之战中击败曹操"}
        ],
        "achievements": [
            "继承父兄基业，稳定江东局势",
            "联合刘备，取得赤壁之战胜利",
            "派吕蒙袭取荆州，扩大领土",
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
            {"type": "义兄", "name": "关羽", "description": "桃园三结义的二兄"}
        ],
        "achievements": [
            "桃园三结义，跟随刘备征战天下",
            "在长坂坡当阳桥喝退曹军，吓死夏侯杰",
            "协助刘备攻取益州、汉中"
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
            {"type": "对手", "name": "曹操", "description": "在赤壁之战中击败曹操"}
        ],
        "achievements": [
            "协助孙策平定江东",
            "在赤壁之战中担任总指挥，大败曹军",
            "提出二分天下战略，计划占据荆州、益州"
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
            {"type": "同事", "name": "关羽", "description": "同为蜀汉五虎上将"}
        ],
        "achievements": [
            "单骑救主，在长坂坡曹军重围中救出刘禅",
            "截江夺阿斗，阻止孙夫人带走刘禅",
            "跟随刘备平定益州、汉中"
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
            {"type": "对手", "name": "诸葛亮", "description": "多次与诸葛亮在北伐中交锋"}
        ],
        "achievements": [
            "成功抵御诸葛亮的北伐",
            "平定辽东公孙渊叛乱",
            "发动高平陵之变，控制曹魏政权"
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
            {"type": "对手", "name": "曹操", "description": "曾联合韩遂反抗曹操"}
        ],
        "achievements": [
            "联合韩遂等关中诸侯反抗曹操",
            "在潼关之战中几乎杀死曹操",
            "投靠刘备后，参与攻取益州"
        ]
    },
    # 添加更多人物...
    "黄忠": {
        "name": "黄忠",
        "alsoKnownAs": "汉升",
        "description": "字汉升，东汉末年名将，蜀汉五虎上将之一。老当益壮，武艺高强。",
        "period": "东汉末年至三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "name": "刘备", "description": "黄忠为刘备效力"},
            {"type": "同事", "name": "关羽", "description": "同为蜀汉五虎上将"}
        ],
        "achievements": [
            "在定军山之战中斩杀夏侯渊",
            "跟随刘备攻取益州、汉中",
            "协助刘备建立蜀汉政权"
        ]
    },
    "魏延": {
        "name": "魏延",
        "alsoKnownAs": "文长",
        "description": "字文长，三国时期蜀汉名将。勇猛善战，但性格高傲。",
        "period": "东汉末年至三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "name": "刘备", "description": "魏延为刘备效力"},
            {"type": "对手", "name": "诸葛亮", "description": "与诸葛亮在军事战略上有分歧"}
        ],
        "achievements": [
            "跟随刘备入蜀，战功卓著",
            "镇守汉中十余年，确保蜀汉北方安全",
            "参与诸葛亮的北伐战争"
        ]
    },
    "姜维": {
        "name": "姜维",
        "alsoKnownAs": "伯约",
        "description": "字伯约，三国时期蜀汉名将。诸葛亮的传人，继承了诸葛亮的北伐事业。",
        "period": "三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "师父", "name": "诸葛亮", "description": "诸葛亮收姜维为徒"},
            {"type": "主公", "name": "刘禅", "description": "姜维辅佐刘禅"}
        ],
        "achievements": [
            "继承诸葛亮遗志，继续北伐曹魏",
            "在洮西之战中大败魏军",
            "发明连弩，改进军事器械"
        ]
    },
    "邓艾": {
        "name": "邓艾",
        "alsoKnownAs": "士载",
        "description": "字士载，三国时期曹魏名将。足智多谋，善于用兵。",
        "period": "三国时期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "name": "司马昭", "description": "邓艾为司马昭效力"},
            {"type": "对手", "name": "姜维", "description": "多次与姜维交战"}
        ],
        "achievements": [
            "偷渡阴平，奇袭成都，灭亡蜀汉",
            "在淮南之战中击败诸葛诞",
            "在与姜维的战争中多次获胜"
        ]
    },
    "钟会": {
        "name": "钟会",
        "alsoKnownAs": "士季",
        "description": "字士季，三国时期曹魏权臣、军事家。才华横溢，但野心勃勃。",
        "period": "三国时期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "name": "司马昭", "description": "钟会为司马昭效力"},
            {"type": "同事", "name": "邓艾", "description": "共同灭亡蜀汉"}
        ],
        "achievements": [
            "协助司马昭平定淮南叛乱",
            "作为主帅率领魏军伐蜀",
            "与邓艾一起灭亡蜀汉"
        ]
    },
    "吕蒙": {
        "name": "吕蒙",
        "alsoKnownAs": "子明",
        "description": "字子明，三国时期东吴名将。勇猛善战，后发奋读书，成为文武双全的将领。",
        "period": "东汉末年至三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "name": "孙权", "description": "吕蒙为孙权效力"},
            {"type": "对手", "name": "关羽", "description": "吕蒙白衣渡江，袭取荆州，导致关羽被杀"}
        ],
        "achievements": [
            "白衣渡江，袭取荆州，擒杀关羽",
            "在逍遥津之战中保护孙权安全撤退",
            "接替鲁肃镇守陆口"
        ]
    },
    "陆逊": {
        "name": "陆逊",
        "alsoKnownAs": "伯言",
        "description": "字伯言，三国时期东吴名将、政治家。出将入相，是东吴的重要人物。",
        "period": "三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "name": "孙权", "description": "陆逊为孙权效力"},
            {"type": "对手", "name": "刘备", "description": "在夷陵之战中击败刘备"}
        ],
        "achievements": [
            "在夷陵之战中火烧连营，大败刘备",
            "在石亭之战中击败曹休",
            "担任东吴丞相，辅佐孙权治理国家"
        ]
    },
    "甘宁": {
        "name": "甘宁",
        "alsoKnownAs": "兴霸",
        "description": "字兴霸，三国时期东吴名将。勇猛善战，有锦帆贼之称。",
        "period": "东汉末年至三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "name": "孙权", "description": "甘宁为孙权效力"},
            {"type": "同事", "name": "吕蒙", "description": "共同为东吴效力"}
        ],
        "achievements": [
            "在濡须口之战中百骑劫曹营",
            "跟随孙权攻取江夏，斩杀黄祖",
            "在合肥之战中保护孙权安全撤退"
        ]
    },
    "太史慈": {
        "name": "太史慈",
        "alsoKnownAs": "子义",
        "description": "字子义，东汉末年名将。武艺高强，箭术精湛。",
        "period": "东汉末年",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "name": "孙策", "description": "太史慈为孙策效力"},
            {"type": "主公", "name": "孙权", "description": "孙策死后，太史慈继续为孙权效力"}
        ],
        "achievements": [
            "协助孙策平定江东",
            "在神亭岭之战中与孙策大战",
            "担任建昌都尉，抵御刘表"}
        ],
        "achievements": [
            "协助孙策平定江东",
            "在神亭岭之战中与孙策大战",
            "担任建昌都尉，抵御刘表"
        ]
    },
    "夏侯惇": {
        "name": "夏侯惇",
        "alsoKnownAs": "元让",
        "description": "字元让，东汉末年名将，曹魏开国元勋。曹操的族弟，勇猛善战。",
        "period": "东汉末年至三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "name": "曹操", "description": "夏侯惇为曹操效力"},
            {"type": "族弟", "name": "曹操", "description": "夏侯惇是曹操的族弟"}
        ],
        "achievements": [
            "跟随曹操起兵，参与讨伐董卓",
            "在兖州之战中击败吕布",
            "担任曹魏大将军，总领军事"
        ]
    },
    "夏侯渊": {
        "name": "夏侯渊",
        "alsoKnownAs": "妙才",
        "description": "字妙才，东汉末年名将，曹魏开国元勋。曹操的族弟，善于千里奔袭。",
        "period": "东汉末年至三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "name": "曹操", "description": "夏侯渊为曹操效力"},
            {"type": "族弟", "name": "曹操", "description": "夏侯渊是曹操的族弟"}
        ],
        "achievements": [
            "跟随曹操起兵，参与讨伐董卓",
            "平定关西地区，击败马超、韩遂",
            "镇守汉中，抵御刘备"
        ]
    },
    "张辽": {
        "name": "张辽",
        "alsoKnownAs": "文远",
        "description": "字文远，三国时期曹魏名将，五子良将之一。勇猛善战，威震逍遥津。",
        "period": "东汉末年至三国时期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "name": "曹操", "description": "张辽为曹操效力"},
            {"type": "同事", "name": "夏侯惇", "description": "共同为曹魏效力"}
        ],
        "achievements": [
            "在逍遥津之战中以八百人击败孙权十万大军",
            "跟随曹操平定北方",
            "在白狼山之战中斩杀蹋顿"
        ]
    },
    "徐晃": {
        "name": "徐晃",
        "alsoKnownAs": "公明",
        "description": "字公明，三国时期曹魏名将，五子良将之一。勇猛善战，治军严格。",
        "period": "东汉末年至三国时期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "name": "曹操", "description": "徐晃为曹操效力"},
            {"type": "同事", "name": "张辽", "description": "同为曹魏五子良将"}
        ],
        "achievements": [
            "在樊城之战中击败关羽，解樊城之围",
            "跟随曹操平定北方",
            "在汉中之战中击败刘备"
        ]
    },
    "张郃": {
        "name": "张郃",
        "alsoKnownAs": "儁乂",
        "description": "字儁乂，三国时期曹魏名将，五子良将之一。足智多谋，善于用兵。",
        "period": "东汉末年至三国时期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "name": "曹操", "description": "张郃为曹操效力"},
            {"type": "同事", "name": "张辽", "description": "同为曹魏五子良将"}
        ],
        "achievements": [
            "跟随曹操平定北方",
            "在街亭之战中击败马谡，迫使诸葛亮退兵",
            "在与蜀汉的战争中多次获胜"
        ]
    },
    "于禁": {
        "name": "于禁",
        "alsoKnownAs": "文则",
        "description": "字文则，三国时期曹魏名将，五子良将之一。治军严格，深得曹操信任。",
        "period": "东汉末年至三国时期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "name": "曹操", "description": "于禁为曹操效力"},
            {"type": "同事", "name": "张辽", "description": "同为曹魏五子良将"}
        ],
        "achievements": [
            "跟随曹操平定北方",
            "在官渡之战中击败袁绍",
            "在与张绣的战争中表现出色"
        ]
    },
    "乐进": {
        "name": "乐进",
        "alsoKnownAs": "文谦",
        "description": "字文谦，三国时期曹魏名将，五子良将之一。勇猛善战，身先士卒。",
        "period": "东汉末年至三国时期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "name": "曹操", "description": "乐进为曹操效力"},
            {"type": "同事", "name": "张辽", "description": "同为曹魏五子良将"}
        ],
        "achievements": [
            "跟随曹操起兵，参与讨伐董卓",
            "在官渡之战中击败袁绍",
            "在合肥之战中与张辽、李典共同击败孙权"
        ]
    },
    "庞统": {
        "name": "庞统",
        "alsoKnownAs": "士元、凤雏",
        "description": "字士元，号凤雏，东汉末年著名谋士，与诸葛亮齐名。",
        "period": "东汉末年",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "name": "刘备", "description": "庞统为刘备效力"},
            {"type": "挚友", "name": "诸葛亮", "description": "与诸葛亮并称为卧龙凤雏"}
        ],
        "achievements": [
            "为刘备制定入蜀之策",
            "协助刘备攻取益州",
            "在落凤坡之战中阵亡"
        ]
    },
    "法正": {
        "name": "法正",
        "alsoKnownAs": "孝直",
        "description": "字孝直，三国时期蜀汉著名谋士。足智多谋，深受刘备信任。",
        "period": "东汉末年至三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "主公", "name": "刘备", "description": "法正为刘备效力"},
            {"type": "同事", "name": "诸葛亮", "description": "共同为刘备效力"}
        ],
        "achievements": [
            "为刘备制定攻取益州、汉中的战略",
            "协助刘备在定军山之战中击败夏侯渊",
            "担任蜀汉尚书令，辅佐刘备治理国家"
        ]
    },
    "徐庶": {
        "name": "徐庶",
        "alsoKnownAs": "元直",
        "description": "字元直，东汉末年著名谋士。先为刘备效力，后被迫投靠曹操。",
        "period": "东汉末年",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "旧主", "name": "刘备", "description": "徐庶曾为刘备效力"},
            {"type": "主公", "name": "曹操", "description": "徐庶被迫为曹操效力"}
        ],
        "achievements": [
            "为刘备推荐诸葛亮",
            "在新野之战中击败曹操",
            "在曹魏担任御史中丞"
        ]
    },
    "程昱": {
        "name": "程昱",
        "alsoKnownAs": "仲德",
        "description": "字仲德，三国时期曹魏著名谋士。足智多谋，深得曹操信任。",
        "period": "东汉末年至三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "name": "曹操", "description": "程昱为曹操效力"},
            {"type": "同事", "name": "郭嘉", "description": "共同为曹操效力"}
        ],
        "achievements": [
            "为曹操制定早期发展战略",
            "在兖州之战中保全三城",
            "在官渡之战中为曹操出谋划策"
        ]
    },
    "郭嘉": {
        "name": "郭嘉",
        "alsoKnownAs": "奉孝",
        "description": "字奉孝，三国时期曹魏著名谋士。才华横溢，深得曹操信任。",
        "period": "东汉末年",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "name": "曹操", "description": "郭嘉为曹操效力"},
            {"type": "同事", "name": "荀彧", "description": "共同为曹操效力"}
        ],
        "achievements": [
            "为曹操制定平定北方的战略",
            "在官渡之战中为曹操出谋划策",
            "预测孙策将被刺杀"
        ]
    },
    "荀彧": {
        "name": "荀彧",
        "alsoKnownAs": "文若",
        "description": "字文若，三国时期曹魏著名谋士，政治家。曹操的首席谋士，被誉为王佐之才。",
        "period": "东汉末年至三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "name": "曹操", "description": "荀彧为曹操效力"},
            {"type": "同事", "name": "郭嘉", "description": "共同为曹操效力"}
        ],
        "achievements": [
            "为曹操制定挟天子以令诸侯的战略",
            "推荐郭嘉、荀攸、钟繇等人才",
            "在官渡之战中坚定曹操的信心"
        ]
    },
    "荀攸": {
        "name": "荀攸",
        "alsoKnownAs": "公达",
        "description": "字公达，三国时期曹魏著名谋士。荀彧的侄子，足智多谋。",
        "period": "东汉末年至三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "name": "曹操", "description": "荀攸为曹操效力"},
            {"type": "叔父", "name": "荀彧", "description": "荀攸是荀彧的侄子"}
        ],
        "achievements": [
            "为曹操制定了十二奇策",
            "在官渡之战中为曹操出谋划策",
            "协助曹操击败吕布"
        ]
    },
    "贾诩": {
        "name": "贾诩",
        "alsoKnownAs": "文和",
        "description": "字文和，三国时期曹魏著名谋士。足智多谋，被称为毒士。",
        "period": "东汉末年至三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "主公", "name": "曹操", "description": "贾诩为曹操效力"},
            {"type": "同事", "name": "荀彧", "description": "共同为曹操效力"}
        ],
        "achievements": [
            "为张绣制定战略，多次击败曹操",
            "说服张绣投降曹操",
            "在官渡之战中为曹操出谋划策"
        ]
    },
    "鲁肃": {
        "name": "鲁肃",
        "alsoKnownAs": "子敬",
        "description": "字子敬，三国时期东吴著名谋士、政治家。主张联刘抗曹，是孙刘联盟的重要推动者。",
        "period": "东汉末年至三国初期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "name": "孙权", "description": "鲁肃为孙权效力"},
            {"type": "同事", "name": "周瑜", "description": "共同为孙权效力"}
        ],
        "achievements": [
            "为孙权制定榻上策战略",
            "促成孙刘联盟，取得赤壁之战胜利",
            "担任东吴大都督，镇守陆口"
        ]
    },
    "张昭": {
        "name": "张昭",
        "alsoKnownAs": "子布",
        "description": "字子布，三国时期东吴著名谋士、政治家。孙策托孤大臣，深受孙权敬重。",
        "period": "东汉末年至三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "name": "孙权", "description": "张昭为孙权效力"},
            {"type": "同事", "name": "周瑜", "description": "共同为孙权效力"}
        ],
        "achievements": [
            "协助孙策平定江东",
            "孙策托孤大臣，辅佐孙权",
            "担任东吴丞相，辅佐孙权治理国家"
        ]
    },
    "诸葛瑾": {
        "name": "诸葛瑾",
        "alsoKnownAs": "子瑜",
        "description": "字子瑜，三国时期东吴著名谋士、政治家。诸葛亮的兄长。",
        "period": "东汉末年至三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "name": "孙权", "description": "诸葛瑾为孙权效力"},
            {"type": "弟弟", "name": "诸葛亮", "description": "诸葛瑾是诸葛亮的兄长"}
        ],
        "achievements": [
            "为孙权出谋划策，深受信任",
            "担任东吴大将军，总领军事",
            "多次出使蜀汉，维护孙刘联盟"
        ]
    },
    "顾雍": {
        "name": "顾雍",
        "alsoKnownAs": "元叹",
        "description": "字元叹，三国时期东吴著名政治家。为人稳重，深得孙权信任。",
        "period": "东汉末年至三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "name": "孙权", "description": "顾雍为孙权效力"},
            {"type": "同事", "name": "张昭", "description": "共同为孙权效力"}
        ],
        "achievements": [
            "担任东吴丞相长达十九年",
            "辅佐孙权治理国家，推行仁政",
            "选拔和培养了大量人才"
        ]
    },
    "阚泽": {
        "name": "阚泽",
        "alsoKnownAs": "德润",
        "description": "字德润，三国时期东吴著名学者、政治家。博学多才，深得孙权信任。",
        "period": "东汉末年至三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "name": "孙权", "description": "阚泽为孙权效力"},
            {"type": "同事", "name": "鲁肃", "description": "共同为孙权效力"}
        ],
        "achievements": [
            "在赤壁之战中献上诈降书",
            "担任东吴太子太傅，教导太子孙和",
            "校订儒家经典，传播文化"
        ]
    },
    "步骘": {
        "name": "步骘",
        "alsoKnownAs": "子山",
        "description": "字子山，三国时期东吴著名政治家、军事家。为人宽厚，深得孙权信任。",
        "period": "东汉末年至三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "name": "孙权", "description": "步骘为孙权效力"},
            {"type": "同事", "name": "诸葛瑾", "description": "共同为孙权效力"}
        ],
        "achievements": [
            "平定交州，扩大东吴领土",
            "担任东吴丞相，辅佐孙权治理国家",
            "多次出使蜀汉，维护孙刘联盟"
        ]
    },
    "朱然": {
        "name": "朱然",
        "alsoKnownAs": "义封",
        "description": "字义封，三国时期东吴著名将领。勇猛善战，深得孙权信任。",
        "period": "东汉末年至三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "主公", "name": "孙权", "description": "朱然为孙权效力"},
            {"type": "同事", "name": "陆逊", "description": "共同为孙权效力"}
        ],
        "achievements": [
            "在夷陵之战中击败刘备",
            "在江陵之战中坚守六个月，击败魏军",
            "担任东吴左大司马，总领军事"
        ]
    },
    "陆抗": {
        "name": "陆抗",
        "alsoKnownAs": "幼节",
        "description": "字幼节，三国时期东吴著名将领。陆逊的儿子，被誉为东吴最后的名将。",
        "period": "三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "父亲", "name": "陆逊", "description": "陆抗是陆逊的儿子"},
            {"type": "主公", "name": "孙皓", "description": "陆抗为孙皓效力"}
        ],
        "achievements": [
            "在西陵之战中击败羊祜",
            "镇守荆州，抵御西晋",
            "上书孙皓，提出治国方略"
        ]
    },
    "羊祜": {
        "name": "羊祜",
        "alsoKnownAs": "叔子",
        "description": "字叔子，西晋著名将领、政治家。镇守荆州，与陆抗对峙。",
        "period": "三国后期至西晋",
        "affiliation": "西晋",
        "relationships": [
            {"type": "对手", "name": "陆抗", "description": "羊祜与陆抗对峙"},
            {"type": "主公", "name": "司马炎", "description": "羊祜为司马炎效力"}
        ],
        "achievements": [
            "镇守荆州，发展生产，增强实力",
            "为西晋制定灭吴之策",
            "与陆抗对峙，保持边境和平"
        ]
    },
    "杜预": {
        "name": "杜预",
        "alsoKnownAs": "元凯",
        "description": "字元凯，西晋著名将领、军事家、学者。博学多才，被誉为杜武库。",
        "period": "三国后期至西晋",
        "affiliation": "西晋",
        "relationships": [
            {"type": "主公", "name": "司马炎", "description": "杜预为司马炎效力"},
            {"type": "同事", "name": "羊祜", "description": "共同为司马炎效力"}
        ],
        "achievements": [
            "参与制定灭吴之策",
            "率领西晋军队灭亡东吴",
            "修订法律，发展生产"
        ]
    },
    "王濬": {
        "name": "王濬",
        "alsoKnownAs": "士治",
        "description": "字士治，西晋著名将领。率领水军灭亡东吴。",
        "period": "三国后期至西晋",
        "affiliation": "西晋",
        "relationships": [
            {"type": "主公", "name": "司马炎", "description": "王濬为司马炎效力"},
            {"type": "同事", "name": "杜预", "description": "共同灭亡东吴"}
        ],
        "achievements": [
            "建造楼船，训练水军",
            "率领水军沿长江而下，灭亡东吴",
            "在灭吴之战中立下赫赫战功"
        ]
    },
    "刘禅": {
        "name": "刘禅",
        "alsoKnownAs": "公嗣、阿斗",
        "description": "字公嗣，小字阿斗，三国时期蜀汉第二位皇帝。刘备的儿子，在位四十一年。",
        "period": "三国时期",
        "affiliation": "蜀汉",
        "relationships": [
            {"type": "父亲", "name": "刘备", "description": "刘禅是刘备的儿子"},
            {"type": "军师", "name": "诸葛亮", "description": "诸葛亮辅佐刘禅"}
        ],
        "achievements": [
            "继承刘备皇位，维持蜀汉政权",
            "在诸葛亮的辅佐下，发展蜀汉经济",
            "在蜀汉灭亡后，保全自身及蜀汉宗室"
        ]
    },
    "曹丕": {
        "name": "曹丕",
        "alsoKnownAs": "子桓",
        "description": "字子桓，三国时期曹魏第一位皇帝。曹操的儿子，文学家，与曹操、曹植并称三曹。",
        "period": "三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "父亲", "name": "曹操", "description": "曹丕是曹操的儿子"},
            {"type": "弟弟", "name": "曹植", "description": "曹丕是曹植的哥哥"}
        ],
        "achievements": [
            "继承曹操魏王之位",
            "逼迫汉献帝禅位，建立曹魏政权",
            "推行九品中正制，完善选官制度",
            "创作《典论》等文学作品"
        ]
    },
    "曹植": {
        "name": "曹植",
        "alsoKnownAs": "子建",
        "description": "字子建，三国时期曹魏著名文学家。曹操的儿子，与曹操、曹丕并称三曹。",
        "period": "三国初期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "父亲", "name": "曹操", "description": "曹植是曹操的儿子"},
            {"type": "哥哥", "name": "曹丕", "description": "曹植是曹丕的弟弟"}
        ],
        "achievements": [
            "创作《洛神赋》《白马篇》等文学作品",
            "在文学史上占有重要地位",
            "被称为建安之杰"
        ]
    },
    "孙亮": {
        "name": "孙亮",
        "alsoKnownAs": "子明",
        "description": "字子明，三国时期东吴第二位皇帝。孙权的儿子，在位六年。",
        "period": "三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "父亲", "name": "孙权", "description": "孙亮是孙权的儿子"},
            {"type": "臣子", "name": "孙綝", "description": "孙綝专权，废黜孙亮"}
        ],
        "achievements": [
            "继承孙权皇位",
            "试图除掉孙綝，失败被废"
        ]
    },
    "孙休": {
        "name": "孙休",
        "alsoKnownAs": "子烈",
        "description": "字子烈，三国时期东吴第三位皇帝。孙权的儿子，在位六年。",
        "period": "三国时期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "父亲", "name": "孙权", "description": "孙休是孙权的儿子"},
            {"type": "臣子", "name": "张布", "description": "张布辅佐孙休"}
        ],
        "achievements": [
            "除掉孙綝，夺回政权",
            "推行教育，发展文化",
            "制定法律，稳定社会"
        ]
    },
    "孙皓": {
        "name": "孙皓",
        "alsoKnownAs": "元宗",
        "description": "字元宗，三国时期东吴最后一位皇帝。孙和的儿子，在位十六年。",
        "period": "三国后期",
        "affiliation": "孙吴",
        "relationships": [
            {"type": "父亲", "name": "孙和", "description": "孙皓是孙和的儿子"},
            {"type": "臣子", "name": "陆抗", "description": "陆抗辅佐孙皓"}
        ],
        "achievements": [
            "继承皇位，初期励精图治",
            "后来变得残暴，导致东吴灭亡",
            "在西晋灭亡东吴后，投降西晋"
        ]
    },
    "司马炎": {
        "name": "司马炎",
        "alsoKnownAs": "安世",
        "description": "字安世，西晋开国皇帝。司马懿的孙子，司马昭的儿子。",
        "period": "三国后期至西晋",
        "affiliation": "西晋",
        "relationships": [
            {"type": "祖父", "name": "司马懿", "description": "司马炎是司马懿的孙子"},
            {"type": "父亲", "name": "司马昭", "description": "司马炎是司马昭的儿子"}
        ],
        "achievements": [
            "逼迫魏元帝禅位，建立西晋政权",
            "灭亡东吴，统一中国",
            "推行太康之治，发展经济"
        ]
    },
    "司马昭": {
        "name": "司马昭",
        "alsoKnownAs": "子上",
        "description": "字子上，三国时期曹魏权臣。司马懿的儿子，司马师的弟弟。",
        "period": "三国后期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "父亲", "name": "司马懿", "description": "司马昭是司马懿的儿子"},
            {"type": "哥哥", "name": "司马师", "description": "司马昭是司马师的弟弟"}
        ],
        "achievements": [
            "继承司马师的权力，掌握曹魏政权",
            "灭亡蜀汉，扩大领土",
            "为司马炎建立西晋奠定基础"
        ]
    },
    "司马师": {
        "name": "司马师",
        "alsoKnownAs": "子元",
        "description": "字子元，三国时期曹魏权臣。司马懿的儿子，司马昭的哥哥。",
        "period": "三国后期",
        "affiliation": "曹魏",
        "relationships": [
            {"type": "父亲", "name": "司马懿", "description": "司马师是司马懿的儿子"},
            {"type": "弟弟", "name": "司马昭", "description": "司马师是司马昭的哥哥"}
        ],
        "achievements": [
            "继承司马懿的权力，掌握曹魏政权",
            "平定淮南叛乱",
            "废黜魏帝曹芳，另立曹髦"
        ]
    }
}

# 导入数据到数据库
def import_data():
    with app.app_context():
        for char_name, char_data in sanguo_characters.items():
            # 检查人物是否已存在
            existing_char = Character.query.filter_by(name=char_name).first()
            if not existing_char:
                # 创建新人物
                character = Character(
                    name=char_data['name'],
                    also_known_as=char_data['alsoKnownAs'],
                    description=char_data['description'],
                    period=char_data['period'],
                    affiliation=char_data['affiliation']
                )
                db.session.add(character)
                db.session.commit()
                
                # 导入人物关系
                for rel in char_data['relationships']:
                    relationship = Relationship(
                        character_id=character.id,
                        type=rel['type'],
                        related_character_name=rel['name'],
                        description=rel['description']
                    )
                    db.session.add(relationship)
                
                # 导入主要事迹
                for achievement in char_data['achievements']:
                    achievement = Achievement(
                        character_id=character.id,
                        content=achievement
                    )
                    db.session.add(achievement)
        
        db.session.commit()
        print("数据导入完成！")

# API接口
@app.route('/api/characters', methods=['GET'])
def get_characters():
    search_term = request.args.get('search', '')
    if search_term:
        characters = Character.query.filter(Character.name.like(f'%{search_term}%') | Character.also_known_as.like(f'%{search_term}%')).all()
    else:
        characters = Character.query.all()
    
    result = []
    for char in characters:
        result.append({
            'id': char.id,
            'name': char.name,
            'alsoKnownAs': char.also_known_as,
            'description': char.description,
            'period': char.period,
            'affiliation': char.affiliation
        })
    
    return jsonify(result)

@app.route('/api/character/<name>', methods=['GET'])
def get_character(name):
    character = Character.query.filter_by(name=name).first()
    if not character:
        return jsonify({'error': '人物不存在'}), 404
    
    # 获取人物关系
    relationships = []
    for rel in character.relationships:
        relationships.append({
            'type': rel.type,
            'name': rel.related_character_name,
            'description': rel.description
        })
    
    # 获取主要事迹
    achievements = []
    for achievement in character.achievements:
        achievements.append(achievement.content)
    
    result = {
        'id': character.id,
        'name': character.name,
        'alsoKnownAs': character.also_known_as,
        'description': character.description,
        'period': character.period,
        'affiliation': character.affiliation,
        'relationships': relationships,
        'achievements': achievements
    }
    
    return jsonify(result)

# 运行应用
if __name__ == '__main__':
    # 导入数据
    import_data()
    
    # 启动Flask应用
    app.run(debug=True, host='0.0.0.0', port=5000)

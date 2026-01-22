/**
 * Module: BuiltinHdrGroups
 * Original ID: 650202
 * Exports: HdrGroup, BuiltinHdrGroups
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HdrGroup = t.BuiltinHdrGroups = void 0;
var o = a(n(797560)),
i = n(999980),
r = {

    plugin_render_hdr_id0: "东方都会",
    plugin_render_hdr_id1: "市区早八点",
    plugin_render_hdr_id2: "都市初醒",
    plugin_render_hdr_id3: "北欧老城",
    plugin_render_hdr_id4: "海湾之旅",
    plugin_render_hdr_id5: "海港小镇",
    plugin_render_hdr_id6: "阳光沙滩",
    plugin_render_hdr_id7: "碧海蓝天",
    plugin_render_hdr_id8: "北国雪景",
    plugin_render_hdr_id9: "欧式花园",
    plugin_render_hdr_id10: "城市公园",
    plugin_render_hdr_id11: "田园春色",
    plugin_render_hdr_id12: "郊外风情",
    plugin_render_hdr_id13: "春回大地",
    plugin_render_hdr_id14: "落叶知秋",
    plugin_render_hdr_id15: "宜人秋色",
    plugin_render_hdr_id16: "塞外午后",
    plugin_render_hdr_id17: "无外景",
    plugin_render_hdr_id19: "长夜未央",
    plugin_render_hdr_id20: "暮色降临",
    plugin_render_hdr_id21: "华灯初上",
    plugin_render_hdr_id18: "不夜之城",
    plugin_render_hdr_id22: "乡村夜色",
    plugin_render_hdr_small_harbor_night: "小乌港",
    plugin_render_hdr_konigsallee_night: "科尼格萨利",
    plugin_render_hdr_venice_dawn_night: "威尼斯黎明",
    plugin_render_hdr_bell_park_dawn_night: "贝尔公园",
    plugin_render_hdr_kiara_dusk_night: "基亚拉黄昏",
    plugin_render_hdr_outdoor_wood_glass: "绿野仙踪",
    plugin_render_hdr_outdoor_city_park: "城市公园",
    plugin_render_hdr_outdoor_wood_rock: "森林幽径",
    plugin_render_hdr_outdoor_park_wood: "冬日暖阳",
    plugin_render_hdr_outdoor_park: "宁静公园",
    plugin_render_hdr_outdoor_sea_sky: "碧海蓝天",
    plugin_render_hdr_outdoor_hill_curve: "山海情",
    plugin_render_hdr_outdoor_bridge: "希望之路",
    plugin_render_hdr_outdoor_glass_moutain: "广袤之巅",
    plugin_render_hdr_outdoor_plane: "一望无际",
    plugin_render_hdr_outdoor_hill_top: "一马平川",
    plugin_render_hdr_outdoor_snowy_park: "北国雪景",
    plugin_render_hdr_outdoor_empty: "无外景",
    plugin_render_hdr_outdoor_konigsallee: "国王大道",
    plugin_render_hdr_outdoor_portland: "波特兰广场",
    plugin_render_hdr_outdoor_autumn_park: "秋雨公园",
    plugin_render_hdr_outdoor_bank: "自然河岸",
    plugin_render_hdr_g_vrsky: "VRSky",
    plugin_render_hdr_vifa_lyth_wood_field: "幽静庄园",
    plugin_render_hdr_vifa_lake: "湖光山色",
    plugin_render_hdr_vifa_shudulake: "静谧湖边",
    plugin_render_hdr_vifa_dreif: "青青草地",
    plugin_render_hdr_vifa_simons_town: "基岩海岸",
    plugin_render_hdr_vifa_forest_park: "晨曦之光",
    plugin_render_hdr_vifa_coastal_dusk: "海岸黄昏",
    plugin_render_hdr_vifa_gata_dusk: "加塔黄昏",
    plugin_render_hdr_vifa_elle_dusk: "埃雷黄昏"
},
l = function(e) {

    return r[e] ? r[e] : e
},
s = t.HdrGroup = function(e) {

    return e.Day = "day",
    e.Night = "night",
    e.Outdoor = "day-outdoor",
    e.General = "general",
    e.Assembly = "assembly",
    e.Vifa = "vifa",
    e.VifaDusk = "vifa-dusk",
    e.VifaNight = "vifa-night",
    e.Expert = "expert",
    e.Custom = "custom",
    e
}({
});
t.BuiltinHdrGroups = (0, o.default)((0, o.default)((0, o.default)((0, o.default)((0, o.default)((0, o.default)((0, o.default)((0, o.default)((0, o.default)({
}, s.Day, [{

    id: "0",
    label: l("plugin_render_hdr_id0"),
    key: i.HDR_DATABASE.UID.LJZ_DAY,
    icon: String("../res/ImgHdr/1_LJZ_DAY_icon.jpg"),
    url: String("../res/ImgUrl/1_LJZ_DAY.jpg"),
    enabled: !0,
    available: !0
}, {

id: "1",
label: l("plugin_render_hdr_id1"),
key: i.HDR_DATABASE.UID.PEOPLES_SQUARE,
icon: String("../res/ImgHdr/2_PEOPLES_SQUARE_icon.jpg"),
url: String("../res/ImgUrl/2_PEOPLES_SQUARE.jpg"),
enabled: !0
}, {

id: "2",
label: l("plugin_render_hdr_id2"),
key: i.HDR_DATABASE.UID.PEOPLES_SQUARE_DAWN,
icon: String("../res/ImgHdr/3_PEOPLES_SQUARE_DAWN_icon.jpg"),
url: String("../res/ImgUrl/3_PEOPLES_SQUARE_DAWN.jpg"),
enabled: !0
}, {

id: "3",
label: l("plugin_render_hdr_id3"),
key: i.HDR_DATABASE.UID.NORTH_EURO_CITY,
icon: String("../res/ImgHdr/4_NORTH_EURO_CITY_icon.jpg"),
url: String("../res/ImgUrl/4_NORTH_EURO_CITY.jpg"),
enabled: !0
}, {

id: "4",
label: l("plugin_render_hdr_id4"),
key: i.HDR_DATABASE.UID.BAY_TOUR,
icon: String("../res/ImgHdr/5_BAY_TOUR_icon.jpg"),
url: String("../res/ImgUrl/5_BAY_TOUR.jpg"),
enabled: !0
}, {

id: "5",
label: l("plugin_render_hdr_id5"),
key: i.HDR_DATABASE.UID.VENICE_DAWN,
icon: String("../res/ImgHdr/6_VENICE_DAWN_icon.jpg"),
url: String("../res/ImgUrl/6_VENICE_DAWN.jpg"),
enabled: !0
}, {

id: "6",
label: l("plugin_render_hdr_id6"),
key: i.HDR_DATABASE.UID.UMHLANGA_SUNRISE,
icon: String("../res/ImgHdr/7_UMHLANGA_SUNRISE_icon.jpg"),
url: String("../res/ImgUrl/7_UMHLANGA_SUNRISE.jpg"),
enabled: !0
}, {

id: "7",
label: l("plugin_render_hdr_id7"),
key: i.HDR_DATABASE.UID.SEA_SKY,
icon: String("../res/ImgHdr/8_SEA_SKY_icon.jpg"),
url: String("../res/ImgUrl/8_SEA_SKY.jpg"),
enabled: !0
}, {

id: "8",
label: l("plugin_render_hdr_id8"),
key: i.HDR_DATABASE.UID.NORTHERN_SNOW,
icon: String("../res/ImgHdr/9_NORTHERN_SNOW_icon.jpg"),
url: String("../res/ImgUrl/9_NORTHERN_SNOW.jpg"),
enabled: !0
}, {

id: "9",
label: l("plugin_render_hdr_id9"),
key: i.HDR_DATABASE.UID.EURO_GARDEN,
icon: String("../res/ImgHdr/10_EURO_GARDEN_icon.jpg"),
url: String("../res/ImgUrl/10_EURO_GARDEN.jpg"),
enabled: !0
}, {

id: "10",
label: l("plugin_render_hdr_id10"),
key: i.HDR_DATABASE.UID.CITY_PARK,
icon: String("../res/ImgHdr/11_CITY_PARK_icon.jpg"),
url: String("../res/ImgUrl/11_CITY_PARK.jpg"),
enabled: !0
}, {

id: "11",
label: l("plugin_render_hdr_id11"),
key: i.HDR_DATABASE.UID.RURAL_SPRING_SCENE,
icon: String("../res/ImgHdr/12_RURAL_SPRING_SCENE_icon.jpg"),
url: String("../res/ImgUrl/12_RURAL_SPRING_SCENE.jpg"),
enabled: !0
}, {

id: "12",
label: l("plugin_render_hdr_id12"),
key: i.HDR_DATABASE.UID.MORNING,
icon: String("../res/ImgHdr/13_MORNING_icon.jpg"),
url: String("../res/ImgUrl/13_MORNING.jpg"),
enabled: !0
}, {

id: "13",
label: l("plugin_render_hdr_id13"),
key: i.HDR_DATABASE.UID.SUNNY_VONDELPARK,
icon: String("../res/ImgHdr/14_SUNNY_VONDELPARK_icon.jpg"),
url: String("../res/ImgUrl/14_SUNNY_VONDELPARK.jpg"),
enabled: !0
}, {

id: "14",
label: l("plugin_render_hdr_id14"),
key: i.HDR_DATABASE.UID.FALLEN_LEAVES,
icon: String("../res/ImgHdr/15_FALLEN_LEAVES_icon.jpg"),
url: String("../res/ImgUrl/15_FALLEN_LEAVES.jpg"),
enabled: !0
}, {

id: "15",
label: l("plugin_render_hdr_id15"),
key: i.HDR_DATABASE.UID.AUTUMN_SCENE,
icon: String("../res/ImgHdr/16_AUTUMN_SCENE_icon.jpg"),
url: String("../res/ImgUrl/16_AUTUMN_SCENE.jpg"),
enabled: !0
}, {

id: "16",
label: l("plugin_render_hdr_id16"),
key: i.HDR_DATABASE.UID.MOUNTAIN_LEDGE,
icon: String("../res/ImgHdr/17_MOUNTAIN_LEDGE_icon.jpg"),
url: String("../res/ImgUrl/17_MOUNTAIN_LEDGE.jpg"),
enabled: !0
}, {

id: "17",
label: l("plugin_render_hdr_id17"),
key: i.HDR_DATABASE.UID.NOOUTDOORSCENE,
icon: String("../res/ImgHdr/18_NOOUTDOORSCENE_icon.jpg"),
url: String("../res/ImgUrl/18_NOOUTDOORSCENE.jpg"),
enabled: !0
}]), s.Night, [{

id: "18",
key: i.HDR_DATABASE.UID.SMALL_HARBOR_NIGHT,
label: l("plugin_render_hdr_small_harbor_night"),
icon: String("../res/ImgHdr/a_small_harbor_night-icon.jpg"),
url: String("../res/ImgUrl/a_small_harbor_night-3d.jpg"),
isNight: !0,
enabled: !0,
available: !1
}, {

id: "19",
key: i.HDR_DATABASE.UID.KONIGSALLEE_NIGHT,
label: l("plugin_render_hdr_konigsallee_night"),
icon: String("../res/ImgHdr/g_konigsallee_night-icon.jpg"),
url: String("../res/ImgUrl/g_konigsallee_night-3d.jpg"),
isNight: !0,
enabled: !0,
available: !1
}, {

id: "20",
key: i.HDR_DATABASE.UID.VENICE_DAWN_NIGHT,
label: l("plugin_render_hdr_venice_dawn_night"),
icon: String("../res/ImgHdr/a_venice_dawn_night-icon.jpg"),
url: String("../res/ImgUrl/a_venice_dawn_night-3d.jpg"),
isNight: !0,
enabled: !0,
available: !1
}, {

id: "21",
label: l("plugin_render_hdr_bell_park_dawn_night"),
key: i.HDR_DATABASE.UID.BELL_PARK_DAWN_NIGHT,
icon: String("../res/ImgHdr/g_bell_park_dawn_night-icon.jpg"),
url: String("../res/ImgUrl/g_bell_park_dawn_night-3d.jpg"),
isNight: !0,
enabled: !0,
available: !1
}, {

id: "22",
key: i.HDR_DATABASE.UID.KIARA_DUSK_NIGHT,
label: l("plugin_render_hdr_kiara_dusk_night"),
icon: String("../res/ImgHdr/shanghai_bund_night_icon.jpg"),
url: String("../res/ImgUrl/shanghai_bund_night_3d.jpg"),
isNight: !0,
enabled: !0,
available: !1
}, {

id: "23",
label: l("plugin_render_hdr_id19"),
key: i.HDR_DATABASE.UID.WUHAN_NIGHT,
icon: String("../res/ImgHdr/20_WUHAN_NIGHT_icon.jpg"),
url: String("../res/ImgUrl/20_WUHAN_NIGHT.jpg"),
isNight: !0,
enabled: !0
}, {

id: "24",
label: l("plugin_render_hdr_id20"),
key: i.HDR_DATABASE.UID.SHENZHEN_NIGHT,
icon: String("../res/ImgHdr/21_SHENZHEN_NIGHT_icon.jpg"),
url: String("../res/ImgUrl/21_SHENZHEN_NIGHT.jpg"),
isNight: !0,
enabled: !0
}, {

id: "25",
label: l("plugin_render_hdr_id21"),
key: i.HDR_DATABASE.UID.PEOPLES_SQUARE_NIGHT,
icon: String("../res/ImgHdr/22_PEOPLES_SQUARE_NIGHT_icon.jpg"),
url: String("../res/ImgUrl/22_PEOPLES_SQUARE_NIGHT.jpg"),
isNight: !0,
enabled: !0
}, {

id: "26",
label: l("plugin_render_hdr_id18"),
key: i.HDR_DATABASE.UID.LJZ_NIGHT,
icon: String("../res/ImgHdr/19_LJZ_NIGHT_icon.jpg"),
url: String("../res/ImgUrl/19_LJZ_NIGHT.jpg"),
isNight: !0,
enabled: !0
}, {

id: "27",
label: l("plugin_render_hdr_id22"),
key: i.HDR_DATABASE.UID.MOONLIT_GLOF,
icon: String("../res/ImgHdr/23_MOONLIT_GLOF_icon.jpg"),
url: String("../res/ImgUrl/23_MOONLIT_GLOF.jpg"),
isNight: !0,
enabled: !0
}]), s.Outdoor, [{

id: "28",
key: i.HDR_DATABASE.UID.O_LILIENSTEIN,
label: l("plugin_render_hdr_outdoor_wood_glass"),
icon: String("../res/ImgHdrOutdoor/4_lilienstein_icon.jpg"),
url: String("../res/ImgHdrOutdoor/4_lilienstein_3d.jpg"),
enabled: !0
}, {

id: "29",
key: i.HDR_DATABASE.UID.O_CITY_PARK,
label: l("plugin_render_hdr_outdoor_city_park"),
icon: String("../res/ImgHdrOutdoor/3_city_park_icon.jpg"),
url: String("../res/ImgHdrOutdoor/3_city_park_3d.jpg"),
enabled: !0
}, {

id: "30",
key: i.HDR_DATABASE.UID.O_FELSENLABYRINTH,
label: l("plugin_render_hdr_outdoor_wood_rock"),
icon: String("../res/ImgHdrOutdoor/5_felsenlabyrinth_icon.jpg"),
url: String("../res/ImgHdrOutdoor/5_felsenlabyrinth_3d.jpg"),
enabled: !0
}, {

id: "31",
key: i.HDR_DATABASE.UID.O_BERGEN,
label: l("plugin_render_hdr_outdoor_park_wood"),
icon: String("../res/ImgHdrOutdoor/2_bergen_icon.jpg"),
url: String("../res/ImgHdrOutdoor/2_bergen_3d.jpg"),
enabled: !0
}, {

id: "32",
key: i.HDR_DATABASE.UID.O_EILENRIEDE_PARK,
label: l("plugin_render_hdr_outdoor_park"),
icon: String("../res/ImgHdrOutdoor/1_eilenriede_park_icon.jpg"),
url: String("../res/ImgHdrOutdoor/1_eilenriede_park_3d.jpg"),
enabled: !0
}, {

id: "33",
key: i.HDR_DATABASE.UID.O_SEA_SKY,
label: l("plugin_render_hdr_outdoor_sea_sky"),
icon: String("../res/ImgHdrOutdoor/6_sea_sky_icon.jpg"),
url: String("../res/ImgHdrOutdoor/6_sea_sky_3d.jpg"),
enabled: !0
}, {

id: "34",
key: i.HDR_DATABASE.UID.O_RED_HILL_CURVE,
label: l("plugin_render_hdr_outdoor_hill_curve"),
icon: String("../res/ImgHdrOutdoor/7_red_hill_curve_icon.jpg"),
url: String("../res/ImgHdrOutdoor/7_red_hill_curve_3d.jpg"),
enabled: !0
}, {

id: "35",
key: i.HDR_DATABASE.UID.O_RAILWAY_BRIDGES,
label: l("plugin_render_hdr_outdoor_bridge"),
icon: String("../res/ImgHdrOutdoor/8_railway_bridges_icon.jpg"),
url: String("../res/ImgHdrOutdoor/8_railway_bridges_3d.jpg"),
enabled: !0
}, {

id: "36",
key: i.HDR_DATABASE.UID.O_RUSTIG,
label: l("plugin_render_hdr_outdoor_glass_moutain"),
icon: String("../res/ImgHdrOutdoor/11_rustig_icon.jpg"),
url: String("../res/ImgHdrOutdoor/11_rustig_3d.jpg"),
enabled: !0
}, {

id: "37",
key: i.HDR_DATABASE.UID.O_QWANTANI,
label: l("plugin_render_hdr_outdoor_plane"),
icon: String("../res/ImgHdrOutdoor/9_qwantani_icon.jpg"),
url: String("../res/ImgHdrOutdoor/9_qwantani_3d.jpg"),
enabled: !0
}, {

id: "38",
key: i.HDR_DATABASE.UID.O_HILLTOP,
label: l("plugin_render_hdr_outdoor_hill_top"),
icon: String("../res/ImgHdrOutdoor/10_hilltop_icon.jpg"),
url: String("../res/ImgHdrOutdoor/10_hilltop_3d.jpg"),
enabled: !0
}, {

id: "39",
key: i.HDR_DATABASE.UID.O_SNOWY_PARK,
label: l("plugin_render_hdr_outdoor_snowy_park"),
icon: String("../res/ImgHdrOutdoor/12_snowy_park_icon.jpg"),
url: String("../res/ImgHdrOutdoor/12_snowy_park_3d.jpg"),
enabled: !0
}, {

id: "40",
key: i.HDR_DATABASE.UID.O_BLANK,
label: l("plugin_render_hdr_outdoor_empty"),
icon: String("../res/ImgHdrOutdoor/0_blank_icon.jpg"),
url: String("../res/ImgHdrOutdoor/0_blank_3d.jpg"),
enabled: !0
}]), s.General, [{

label: l("plugin_render_hdr_id0"),
key: i.HDR_DATABASE.UID.G_LJZ_DAY,
icon: String("../res/ImgHdr/1_LJZ_DAY_icon.jpg"),
url: String("../res/ImgUrl/1_LJZ_DAY.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id1"),
key: i.HDR_DATABASE.UID.G_PEOPLES_SQUARE,
icon: String("../res/ImgHdr/2_PEOPLES_SQUARE_icon.jpg"),
url: String("../res/ImgUrl/2_PEOPLES_SQUARE.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id2"),
key: i.HDR_DATABASE.UID.G_PEOPLES_SQUARE_DAWN,
icon: String("../res/ImgHdr/3_PEOPLES_SQUARE_DAWN_icon.jpg"),
url: String("../res/ImgUrl/3_PEOPLES_SQUARE_DAWN.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_outdoor_konigsallee"),
key: i.HDR_DATABASE.UID.G_KONIGSALLEE,
icon: String("../res/ImgHdrOutdoor/a_konigsallee_icon.jpg"),
url: String("../res/ImgHdrOutdoor/a_konigsallee_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_outdoor_portland"),
key: i.HDR_DATABASE.UID.G_PORTLAND,
icon: String("../res/ImgHdrOutdoor/a_portland_icon.jpg"),
url: String("../res/ImgHdrOutdoor/a_portland_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id3"),
key: i.HDR_DATABASE.UID.G_NORTH_EURO_CITY,
icon: String("../res/ImgHdr/4_NORTH_EURO_CITY_icon.jpg"),
url: String("../res/ImgUrl/4_NORTH_EURO_CITY.jpg"),
enabled: !0
}, {

key: i.HDR_DATABASE.UID.G_CITY_PARK,
label: l("plugin_render_hdr_outdoor_city_park"),
icon: String("../res/ImgHdrOutdoor/3_city_park_icon.jpg"),
url: String("../res/ImgHdrOutdoor/3_city_park_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id11"),
key: i.HDR_DATABASE.UID.G_RURAL_SPRING_SCENE,
icon: String("../res/ImgHdr/12_RURAL_SPRING_SCENE_icon.jpg"),
url: String("../res/ImgUrl/12_RURAL_SPRING_SCENE.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id9"),
key: i.HDR_DATABASE.UID.G_EURO_GARDEN,
icon: String("../res/ImgHdr/10_EURO_GARDEN_icon.jpg"),
url: String("../res/ImgUrl/10_EURO_GARDEN.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id12"),
key: i.HDR_DATABASE.UID.G_MORNING,
icon: String("../res/ImgHdr/13_MORNING_icon.jpg"),
url: String("../res/ImgUrl/13_MORNING.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id13"),
key: i.HDR_DATABASE.UID.G_SUNNY_VONDELPARK,
icon: String("../res/ImgHdr/14_SUNNY_VONDELPARK_icon.jpg"),
url: String("../res/ImgUrl/14_SUNNY_VONDELPARK.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id4"),
key: i.HDR_DATABASE.UID.G_BAY_TOUR,
icon: String("../res/ImgHdr/5_BAY_TOUR_icon.jpg"),
url: String("../res/ImgUrl/5_BAY_TOUR.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id5"),
key: i.HDR_DATABASE.UID.G_VENICE_DAWN,
icon: String("../res/ImgHdr/6_VENICE_DAWN_icon.jpg"),
url: String("../res/ImgUrl/6_VENICE_DAWN.jpg"),
enabled: !0
}, {

key: i.HDR_DATABASE.UID.G_SEA_SKY,
label: l("plugin_render_hdr_outdoor_sea_sky"),
icon: String("../res/ImgHdrOutdoor/6_sea_sky_icon.jpg"),
url: String("../res/ImgHdrOutdoor/6_sea_sky_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id6"),
key: i.HDR_DATABASE.UID.G_UMHLANGA_SUNRISE,
icon: String("../res/ImgHdr/7_UMHLANGA_SUNRISE_icon.jpg"),
url: String("../res/ImgUrl/7_UMHLANGA_SUNRISE.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id8"),
key: i.HDR_DATABASE.UID.G_NORTHERN_SNOW,
icon: String("../res/ImgHdr/9_NORTHERN_SNOW_icon.jpg"),
url: String("../res/ImgUrl/9_NORTHERN_SNOW.jpg"),
enabled: !0
}, {

key: i.HDR_DATABASE.UID.G_LILIENSTEIN,
label: l("plugin_render_hdr_outdoor_wood_glass"),
icon: String("../res/ImgHdrOutdoor/4_lilienstein_icon.jpg"),
url: String("../res/ImgHdrOutdoor/4_lilienstein_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id14"),
key: i.HDR_DATABASE.UID.G_FALLEN_LEAVES,
icon: String("../res/ImgHdr/15_FALLEN_LEAVES_icon.jpg"),
url: String("../res/ImgUrl/15_FALLEN_LEAVES.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id15"),
key: i.HDR_DATABASE.UID.G_AUTUMN_SCENE,
icon: String("../res/ImgHdr/16_AUTUMN_SCENE_icon.jpg"),
url: String("../res/ImgUrl/16_AUTUMN_SCENE.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id16"),
key: i.HDR_DATABASE.UID.G_MOUNTAIN_LEDGE,
icon: String("../res/ImgHdr/17_MOUNTAIN_LEDGE_icon.jpg"),
url: String("../res/ImgUrl/17_MOUNTAIN_LEDGE.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_outdoor_autumn_park"),
key: i.HDR_DATABASE.UID.G_AUTUMN_PARK,
icon: String("../res/ImgHdrOutdoor/a_autumn_park_icon.jpg"),
url: String("../res/ImgHdrOutdoor/a_autumn_park_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_outdoor_bank"),
key: i.HDR_DATABASE.UID.G_BANK,
icon: String("../res/ImgHdrOutdoor/a_bank_icon.jpg"),
url: String("../res/ImgHdrOutdoor/a_bank_3d.jpg"),
enabled: !0
}, {

key: i.HDR_DATABASE.UID.G_QWANTANI,
label: l("plugin_render_hdr_outdoor_plane"),
icon: String("../res/ImgHdrOutdoor/9_qwantani_icon.jpg"),
url: String("../res/ImgHdrOutdoor/9_qwantani_3d.jpg"),
enabled: !0
}, {

key: i.HDR_DATABASE.UID.G_RAILWAY_BRIDGES,
label: l("plugin_render_hdr_outdoor_bridge"),
icon: String("../res/ImgHdrOutdoor/8_railway_bridges_icon.jpg"),
url: String("../res/ImgHdrOutdoor/8_railway_bridges_3d.jpg"),
enabled: !0
}, {

key: i.HDR_DATABASE.UID.G_RED_HILL_CURVE,
label: l("plugin_render_hdr_outdoor_hill_curve"),
icon: String("../res/ImgHdrOutdoor/7_red_hill_curve_icon.jpg"),
url: String("../res/ImgHdrOutdoor/7_red_hill_curve_3d.jpg"),
enabled: !0
}, {

key: i.HDR_DATABASE.UID.G_HILLTOP,
label: l("plugin_render_hdr_outdoor_hill_top"),
icon: String("../res/ImgHdrOutdoor/10_hilltop_icon.jpg"),
url: String("../res/ImgHdrOutdoor/10_hilltop_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id17"),
key: i.HDR_DATABASE.UID.G_NOOUTDOORSCENE,
icon: String("../res/ImgHdr/18_NOOUTDOORSCENE_icon.jpg"),
url: String("../res/ImgUrl/18_NOOUTDOORSCENE.jpg"),
enabled: !0
}]), s.Expert, [{

label: l("plugin_render_hdr_g_vrsky"),
key: i.HDR_DATABASE.UID.G_VRSKY,
icon: String("../res/ImgHdr/g_vrsky_icon.png"),
url: String("../res/ImgUrl/g_vrsky.png"),
enabled: !0
}, {

label: l("plugin_render_hdr_id0"),
key: i.HDR_DATABASE.UID.G_LJZ_DAY,
icon: String("../res/ImgHdr/1_LJZ_DAY_icon.jpg"),
url: String("../res/ImgUrl/1_LJZ_DAY.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id1"),
key: i.HDR_DATABASE.UID.G_PEOPLES_SQUARE,
icon: String("../res/ImgHdr/2_PEOPLES_SQUARE_icon.jpg"),
url: String("../res/ImgUrl/2_PEOPLES_SQUARE.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id2"),
key: i.HDR_DATABASE.UID.G_PEOPLES_SQUARE_DAWN,
icon: String("../res/ImgHdr/3_PEOPLES_SQUARE_DAWN_icon.jpg"),
url: String("../res/ImgUrl/3_PEOPLES_SQUARE_DAWN.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_outdoor_konigsallee"),
key: i.HDR_DATABASE.UID.G_KONIGSALLEE,
icon: String("../res/ImgHdrOutdoor/a_konigsallee_icon.jpg"),
url: String("../res/ImgHdrOutdoor/a_konigsallee_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_outdoor_portland"),
key: i.HDR_DATABASE.UID.G_PORTLAND,
icon: String("../res/ImgHdrOutdoor/a_portland_icon.jpg"),
url: String("../res/ImgHdrOutdoor/a_portland_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id3"),
key: i.HDR_DATABASE.UID.G_NORTH_EURO_CITY,
icon: String("../res/ImgHdr/4_NORTH_EURO_CITY_icon.jpg"),
url: String("../res/ImgUrl/4_NORTH_EURO_CITY.jpg"),
enabled: !0
}, {

key: i.HDR_DATABASE.UID.G_CITY_PARK,
label: l("plugin_render_hdr_outdoor_city_park"),
icon: String("../res/ImgHdrOutdoor/3_city_park_icon.jpg"),
url: String("../res/ImgHdrOutdoor/3_city_park_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id11"),
key: i.HDR_DATABASE.UID.G_RURAL_SPRING_SCENE,
icon: String("../res/ImgHdr/12_RURAL_SPRING_SCENE_icon.jpg"),
url: String("../res/ImgUrl/12_RURAL_SPRING_SCENE.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id9"),
key: i.HDR_DATABASE.UID.G_EURO_GARDEN,
icon: String("../res/ImgHdr/10_EURO_GARDEN_icon.jpg"),
url: String("../res/ImgUrl/10_EURO_GARDEN.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id12"),
key: i.HDR_DATABASE.UID.G_MORNING,
icon: String("../res/ImgHdr/13_MORNING_icon.jpg"),
url: String("../res/ImgUrl/13_MORNING.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id13"),
key: i.HDR_DATABASE.UID.G_SUNNY_VONDELPARK,
icon: String("../res/ImgHdr/14_SUNNY_VONDELPARK_icon.jpg"),
url: String("../res/ImgUrl/14_SUNNY_VONDELPARK.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id4"),
key: i.HDR_DATABASE.UID.G_BAY_TOUR,
icon: String("../res/ImgHdr/5_BAY_TOUR_icon.jpg"),
url: String("../res/ImgUrl/5_BAY_TOUR.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id5"),
key: i.HDR_DATABASE.UID.G_VENICE_DAWN,
icon: String("../res/ImgHdr/6_VENICE_DAWN_icon.jpg"),
url: String("../res/ImgUrl/6_VENICE_DAWN.jpg"),
enabled: !0
}, {

key: i.HDR_DATABASE.UID.G_SEA_SKY,
label: l("plugin_render_hdr_outdoor_sea_sky"),
icon: String("../res/ImgHdrOutdoor/6_sea_sky_icon.jpg"),
url: String("../res/ImgHdrOutdoor/6_sea_sky_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id6"),
key: i.HDR_DATABASE.UID.G_UMHLANGA_SUNRISE,
icon: String("../res/ImgHdr/7_UMHLANGA_SUNRISE_icon.jpg"),
url: String("../res/ImgUrl/7_UMHLANGA_SUNRISE.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id8"),
key: i.HDR_DATABASE.UID.G_NORTHERN_SNOW,
icon: String("../res/ImgHdr/9_NORTHERN_SNOW_icon.jpg"),
url: String("../res/ImgUrl/9_NORTHERN_SNOW.jpg"),
enabled: !0
}, {

key: i.HDR_DATABASE.UID.G_LILIENSTEIN,
label: l("plugin_render_hdr_outdoor_wood_glass"),
icon: String("../res/ImgHdrOutdoor/4_lilienstein_icon.jpg"),
url: String("../res/ImgHdrOutdoor/4_lilienstein_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id14"),
key: i.HDR_DATABASE.UID.G_FALLEN_LEAVES,
icon: String("../res/ImgHdr/15_FALLEN_LEAVES_icon.jpg"),
url: String("../res/ImgUrl/15_FALLEN_LEAVES.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id15"),
key: i.HDR_DATABASE.UID.G_AUTUMN_SCENE,
icon: String("../res/ImgHdr/16_AUTUMN_SCENE_icon.jpg"),
url: String("../res/ImgUrl/16_AUTUMN_SCENE.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id16"),
key: i.HDR_DATABASE.UID.G_MOUNTAIN_LEDGE,
icon: String("../res/ImgHdr/17_MOUNTAIN_LEDGE_icon.jpg"),
url: String("../res/ImgUrl/17_MOUNTAIN_LEDGE.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_outdoor_autumn_park"),
key: i.HDR_DATABASE.UID.G_AUTUMN_PARK,
icon: String("../res/ImgHdrOutdoor/a_autumn_park_icon.jpg"),
url: String("../res/ImgHdrOutdoor/a_autumn_park_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_outdoor_bank"),
key: i.HDR_DATABASE.UID.G_BANK,
icon: String("../res/ImgHdrOutdoor/a_bank_icon.jpg"),
url: String("../res/ImgHdrOutdoor/a_bank_3d.jpg"),
enabled: !0
}, {

key: i.HDR_DATABASE.UID.G_QWANTANI,
label: l("plugin_render_hdr_outdoor_plane"),
icon: String("../res/ImgHdrOutdoor/9_qwantani_icon.jpg"),
url: String("../res/ImgHdrOutdoor/9_qwantani_3d.jpg"),
enabled: !0
}, {

key: i.HDR_DATABASE.UID.G_RAILWAY_BRIDGES,
label: l("plugin_render_hdr_outdoor_bridge"),
icon: String("../res/ImgHdrOutdoor/8_railway_bridges_icon.jpg"),
url: String("../res/ImgHdrOutdoor/8_railway_bridges_3d.jpg"),
enabled: !0
}, {

key: i.HDR_DATABASE.UID.G_RED_HILL_CURVE,
label: l("plugin_render_hdr_outdoor_hill_curve"),
icon: String("../res/ImgHdrOutdoor/7_red_hill_curve_icon.jpg"),
url: String("../res/ImgHdrOutdoor/7_red_hill_curve_3d.jpg"),
enabled: !0
}, {

key: i.HDR_DATABASE.UID.G_HILLTOP,
label: l("plugin_render_hdr_outdoor_hill_top"),
icon: String("../res/ImgHdrOutdoor/10_hilltop_icon.jpg"),
url: String("../res/ImgHdrOutdoor/10_hilltop_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id17"),
key: i.HDR_DATABASE.UID.G_NOOUTDOORSCENE,
icon: String("../res/ImgHdr/18_NOOUTDOORSCENE_icon.jpg"),
url: String("../res/ImgUrl/18_NOOUTDOORSCENE.jpg"),
enabled: !0
}]), s.Assembly, [{

label: l("plugin_render_hdr_id0"),
key: i.HDR_DATABASE.UID.C_LJZ_DAY,
icon: String("../res/ImgHdr/1_LJZ_DAY_icon.jpg"),
url: String("../res/ImgUrl/1_LJZ_DAY.jpg"),
enabled: !0,
available: !0
}, {

label: l("plugin_render_hdr_id1"),
key: i.HDR_DATABASE.UID.C_PEOPLES_SQUARE,
icon: String("../res/ImgHdr/2_PEOPLES_SQUARE_icon.jpg"),
url: String("../res/ImgUrl/2_PEOPLES_SQUARE.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id2"),
key: i.HDR_DATABASE.UID.C_PEOPLES_SQUARE_DAWN,
icon: String("../res/ImgHdr/3_PEOPLES_SQUARE_DAWN_icon.jpg"),
url: String("../res/ImgUrl/3_PEOPLES_SQUARE_DAWN.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id3"),
key: i.HDR_DATABASE.UID.C_NORTH_EURO_CITY,
icon: String("../res/ImgHdr/4_NORTH_EURO_CITY_icon.jpg"),
url: String("../res/ImgUrl/4_NORTH_EURO_CITY.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id4"),
key: i.HDR_DATABASE.UID.C_BAY_TOUR,
icon: String("../res/ImgHdr/5_BAY_TOUR_icon.jpg"),
url: String("../res/ImgUrl/5_BAY_TOUR.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id5"),
key: i.HDR_DATABASE.UID.C_VENICE_DAWN,
icon: String("../res/ImgHdr/6_VENICE_DAWN_icon.jpg"),
url: String("../res/ImgUrl/6_VENICE_DAWN.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id6"),
key: i.HDR_DATABASE.UID.C_UMHLANGA_SUNRISE,
icon: String("../res/ImgHdr/7_UMHLANGA_SUNRISE_icon.jpg"),
url: String("../res/ImgUrl/7_UMHLANGA_SUNRISE.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id7"),
key: i.HDR_DATABASE.UID.C_SEA_SKY,
icon: String("../res/ImgHdr/8_SEA_SKY_icon.jpg"),
url: String("../res/ImgUrl/8_SEA_SKY.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id8"),
key: i.HDR_DATABASE.UID.C_NORTHERN_SNOW,
icon: String("../res/ImgHdr/9_NORTHERN_SNOW_icon.jpg"),
url: String("../res/ImgUrl/9_NORTHERN_SNOW.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id9"),
key: i.HDR_DATABASE.UID.C_EURO_GARDEN,
icon: String("../res/ImgHdr/10_EURO_GARDEN_icon.jpg"),
url: String("../res/ImgUrl/10_EURO_GARDEN.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id10"),
key: i.HDR_DATABASE.UID.C_CITY_PARK,
icon: String("../res/ImgHdr/11_CITY_PARK_icon.jpg"),
url: String("../res/ImgUrl/11_CITY_PARK.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id11"),
key: i.HDR_DATABASE.UID.C_RURAL_SPRING_SCENE,
icon: String("../res/ImgHdr/12_RURAL_SPRING_SCENE_icon.jpg"),
url: String("../res/ImgUrl/12_RURAL_SPRING_SCENE.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id12"),
key: i.HDR_DATABASE.UID.C_MORNING,
icon: String("../res/ImgHdr/13_MORNING_icon.jpg"),
url: String("../res/ImgUrl/13_MORNING.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id13"),
key: i.HDR_DATABASE.UID.C_SUNNY_VONDELPARK,
icon: String("../res/ImgHdr/14_SUNNY_VONDELPARK_icon.jpg"),
url: String("../res/ImgUrl/14_SUNNY_VONDELPARK.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id14"),
key: i.HDR_DATABASE.UID.C_FALLEN_LEAVES,
icon: String("../res/ImgHdr/15_FALLEN_LEAVES_icon.jpg"),
url: String("../res/ImgUrl/15_FALLEN_LEAVES.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id15"),
key: i.HDR_DATABASE.UID.C_AUTUMN_SCENE,
icon: String("../res/ImgHdr/16_AUTUMN_SCENE_icon.jpg"),
url: String("../res/ImgUrl/16_AUTUMN_SCENE.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id16"),
key: i.HDR_DATABASE.UID.C_MOUNTAIN_LEDGE,
icon: String("../res/ImgHdr/17_MOUNTAIN_LEDGE_icon.jpg"),
url: String("../res/ImgUrl/17_MOUNTAIN_LEDGE.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_id17"),
key: i.HDR_DATABASE.UID.C_NOOUTDOORSCENE,
icon: String("../res/ImgHdr/18_NOOUTDOORSCENE_icon.jpg"),
url: String("../res/ImgUrl/18_NOOUTDOORSCENE.jpg"),
enabled: !0
}]), s.Vifa, [{

label: l("plugin_render_hdr_vifa_lyth_wood_field"),
key: i.HDR_DATABASE.UID.V_LYTH_WOOD_FIELD,
icon: String("../res/ImgVifa/v_lyth_wood_field_icon.jpg"),
url: String("../res/ImgVifa/v_lyth_wood_field_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_vifa_lake"),
key: i.HDR_DATABASE.UID.V_LAKE,
icon: String("../res/ImgVifa/v_lake_icon.jpg"),
url: String("../res/ImgVifa/v_lake_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_vifa_shudulake"),
key: i.HDR_DATABASE.UID.V_SHUDULAKE,
icon: String("../res/ImgVifa/v_shudulake_icon.jpg"),
url: String("../res/ImgVifa/v_shudulake_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_vifa_dreif"),
key: i.HDR_DATABASE.UID.V_DREIFALT,
icon: String("../res/ImgVifa/v_dreifaltigkeitsberg_icon.jpg"),
url: String("../res/ImgVifa/v_dreifaltigkeitsberg_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_vifa_simons_town"),
key: i.HDR_DATABASE.UID.V_SIMONS_TOWN,
icon: String("../res/ImgVifa/v_simons_town_rocks_icon.jpg"),
url: String("../res/ImgVifa/v_simons_town_rocks_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_vifa_forest_park"),
key: i.HDR_DATABASE.UID.V_FOREST_PARK,
icon: String("../res/ImgVifa/v_forest_park_icon.jpg"),
url: String("../res/ImgVifa/v_forest_park_3d.jpg"),
enabled: !0
}]), s.VifaDusk, [{

label: l("plugin_render_hdr_vifa_coastal_dusk"),
key: i.HDR_DATABASE.UID.VD_COASTAL_DUSK,
icon: String("../res/ImgVifa/vd_coastal_dusk_icon.jpg"),
url: String("../res/ImgVifa/vd_coastal_dusk_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_vifa_gata_dusk"),
key: i.HDR_DATABASE.UID.VD_GATA_DUSK,
icon: String("../res/ImgVifa/vd_gata_dusk_icon.jpg"),
url: String("../res/ImgVifa/vd_gata_dusk_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_vifa_elle_dusk"),
key: i.HDR_DATABASE.UID.VD_ELLE_DUSK,
icon: String("../res/ImgVifa/vd_eree_dusk_icon.jpg"),
url: String("../res/ImgVifa/vd_eree_dusk_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_vifa_dreif"),
key: i.HDR_DATABASE.UID.VD_DREIFALT,
icon: String("../res/ImgVifa/v_dreifaltigkeitsberg_icon.jpg"),
url: String("../res/ImgVifa/v_dreifaltigkeitsberg_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_vifa_simons_town"),
key: i.HDR_DATABASE.UID.VD_SIMONS_TOWN,
icon: String("../res/ImgVifa/v_simons_town_rocks_icon.jpg"),
url: String("../res/ImgVifa/v_simons_town_rocks_3d.jpg"),
enabled: !0
}, {

label: l("plugin_render_hdr_vifa_forest_park"),
key: i.HDR_DATABASE.UID.VD_FOREST_PARK,
icon: String("../res/ImgVifa/v_forest_park_icon.jpg"),
url: String("../res/ImgVifa/v_forest_park_3d.jpg"),
enabled: !0
}]), s.VifaNight, [{

label: l("plugin_render_hdr_vifa_lyth_wood_field"),
key: i.HDR_DATABASE.UID.VN_LYTH_WOOD_FIELD,
icon: String("../res/ImgVifa/v_lyth_wood_field_icon.jpg"),
url: String("../res/ImgVifa/v_lyth_wood_field_3d.jpg"),
isNight: !0,
enabled: !0
}, {

label: l("plugin_render_hdr_vifa_lake"),
key: i.HDR_DATABASE.UID.VN_LAKE,
icon: String("../res/ImgVifa/v_lake_icon.jpg"),
url: String("../res/ImgVifa/v_lake_3d.jpg"),
isNight: !0,
enabled: !0
}, {

label: l("plugin_render_hdr_vifa_shudulake"),
key: i.HDR_DATABASE.UID.VN_SHUDULAKE,
icon: String("../res/ImgVifa/v_shudulake_icon.jpg"),
url: String("../res/ImgVifa/v_shudulake_3d.jpg"),
isNight: !0,
enabled: !0
}, {

label: l("plugin_render_hdr_vifa_dreif"),
key: i.HDR_DATABASE.UID.VN_DREIFALT,
icon: String("../res/ImgVifa/v_dreifaltigkeitsberg_icon.jpg"),
url: String("../res/ImgVifa/v_dreifaltigkeitsberg_3d.jpg"),
isNight: !0,
enabled: !0
}, {

label: l("plugin_render_hdr_vifa_simons_town"),
key: i.HDR_DATABASE.UID.VN_SIMONS_TOWN,
icon: String("../res/ImgVifa/v_simons_town_rocks_icon.jpg"),
url: String("../res/ImgVifa/v_simons_town_rocks_3d.jpg"),
isNight: !0,
enabled: !0
}, {

label: l("plugin_render_hdr_vifa_forest_park"),
key: i.HDR_DATABASE.UID.VN_FOREST_PARK,
icon: String("../res/ImgVifa/v_forest_park_icon.jpg"),
url: String("../res/ImgVifa/v_forest_park_3d.jpg"),
isNight: !0,
enabled: !0
}])
}

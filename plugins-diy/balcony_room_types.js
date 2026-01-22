/**
 * Module: BALCONY_ROOM_TYPES
 * Original ID: 111968
 * Exports: BALCONY_ROOM_TYPES
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.flueCategory = t.doorCategories = t.chandelierCategories = t.chairCategories = t.ceilingLightCategories = t.cabinetShelfTableCategories = t.bedCategories = t.beamCategory = t.bathCategories = t.applianceCategories = t.accessoryCategories = t.BALCONY_ROOM_TYPES = void 0,
t.isBomEntityMatchCategory = function(e, t) {

    return e.category.categoryType   == =  t.categoryId
},
t.isContentMatchCategories = function(e, t) {

    return t.some((function(t) {

        return e.metadata.categories.includes(t.categoryId)
    }))
},
t.isContentMatchCategory = function(e, t) {

    return e.metadata.categories.includes(t.categoryId)
},
t.isFurnitureInfoMatchCategories = function(e, t) {

    return t.some((function(t) {

        var n;
        return null   == =  (n = e.categories)  ||  void 0   == =  n ? void 0 : n.includes(t.categoryId)
    }))
},
t.isFurnitureInfoMatchCategory = function(e, t) {

    var n;
    return null   == =  (n = e.categories)  ||  void 0   == =  n ? void 0 : n.includes(t.categoryId)
},
t.windowCategories = t.wallOpeningCategory = t.wallNicheCategory = t.tableCategories = t.stairsCategory = t.squareColumnCategory = t.spotlightCategories = t.sofaCategories = t.slabOpeningCategory = t.slabNicheCategory = t.roundColumnCategory = t.riserCategory = t.outletCategory = t.kitchenIslandCategories = t.kitchenApplianceCategories = void 0;
var a = n(635589);
t.windowCategories = [{

        name: "普通窗",
        categoryId: "6953b9f7-38c0-4d29-8066-e4d9f41d18a4",
        contentType: '["param window/ordinary window"]'
    },
{

    name: "推拉窗",
    categoryId: "9bf5ee28-83ee-47e2-888a-9f2a226d4924",
    contentType: '["window/floor-based window", "window/window", "window/parametric window", "window/bay window"]'
},
{

    name: "平开窗",
    categoryId: "130a308f-15b6-4472-8e4e-b43b956cdccc",
    contentType: '["window/bay window", "window/curved window", "window/arched window", "window/parametric window", "window/floor-based window", "window/window"]'
},
{

    name: "落地窗",
    categoryId: "5656c60a-b26c-4bf8-905a-c9da68d6dacf",
    contentType: '["window/floor-based window"]'
},
{

    name: "落地窗",
    categoryId: "78106203-2103-4dbf-a83f-8f57e993f5c6",
    contentType: '["param window/floor-based window"]'
},
{

    name: "转角飘窗",
    categoryId: "4eb23769-bfc6-4b63-b597-e9cd10d26f97",
    contentType: '["parametric corner window"]'
},
{

    name: "转角飘窗",
    categoryId: "f9d2927c-c03f-4175-9283-24e349538e96",
    contentType: '["param window/corner bay window"]'
},
{

    name: "转角窗",
    categoryId: "f8acc479-7a00-40ca-b04a-fa85a9670786",
    contentType: '["parametric corner window"]'
},
{

    name: "转角窗",
    categoryId: "85e4be82-5044-4e58-b5e6-7142decfeaa5",
    contentType: '["param window/corner window"]'
},
{

    name: "飘窗",
    categoryId: "1899cc7b-05a2-41ef-85d1-fd17e0b7887a",
    contentType: '["window/bay window"]'
},
{

    name: "飘窗",
    categoryId: "fe8245b3-1577-409d-adfb-07821a9e88cc",
    contentType: '["param window/bay window"]'
},
{

    name: "内飘窗",
    categoryId: "7eacc661-bf65-41e6-9736-dae8146715ff",
    contentType: '["param window/inner bay window"]'
},
{

    name: "弧形窗",
    categoryId: "9292a9dd-ea90-4f1d-8600-acd0de18ba82",
    contentType: '["param window/curved bay window"]'
}],
t.doorCategories = [{

        name: "单开门",
        categoryId: "69d013d3-354d-44af-bdfd-22a1181a8001",
        contentType: '["door/entry/single swing door"]'
    },
{

    name: "单开门",
    categoryId: "a5124c67-419f-4237-b1fe-d4b69588b8f4",
    contentType: '["param door/single door"]'
},
{

    name: "单开门",
    categoryId: "53efbb61-05cc-423f-874c-036062ccf227",
    contentType: "[]"
},
{

    name: "室内门",
    categoryId: "aa13fe61-23a6-47b3-8741-bab627cd2b30",
    contentType: ""
},
{

    name: "平开门",
    categoryId: "a6f133b9-80b1-41ab-a89b-be3b8f4823fa",
    contentType: '["door/single swing door"]'
},
{

    name: "推拉门",
    categoryId: "2bc73bd5-2f0a-467c-a8ec-4ff285b3a000",
    contentType: '["door/double sliding door", "door/triple sliding door"]'
},
{

    name: "折叠门",
    categoryId: "b0f9c985-79db-465d-997d-6816013786e6",
    contentType: '["door/folding door 3-3", "door/folding door 2-2", "door/folding door 4", "door/folding door 1-4", "door/folding door 1-3", "door/folding door 3"]'
},
{

    name: "双开门",
    categoryId: "aa393685-d86b-4f51-8e93-16a3eeeb8147",
    contentType: '["door/double swing door - symmetrical"]'
},
{

    name: "双开门",
    categoryId: "6bfdc577-b98f-4398-912c-e15234ee3e70",
    contentType: '["door/entry/double swing door - symmetrical"]'
},
{

    name: "双开门",
    categoryId: "87558b63-7bf1-47f6-b683-8e9e5746ede3",
    contentType: '["param door/double door"]'
},
{

    name: "双开门",
    categoryId: "e41090f7-a591-4640-a9e5-8b7082f4a506",
    contentType: "[]"
},
{

    name: "子母门",
    categoryId: "e9eadbdd-03c9-46c3-b947-f13c4e32e908",
    contentType: '["door/entry/double swing door - asymmetrical"]'
},
{

    name: "子母门",
    categoryId: "e4107ef7-a02c-473e-b32c-ad548a39cfef",
    contentType: '["param door/child mother door"]'
},
{

    name: "子母门",
    categoryId: "ea6de5df-7c2b-4beb-93eb-4ac1c9d8cb81",
    contentType: "[]"
},
{

    name: "移门",
    categoryId: "2bc73bd5-2f0a-467c-a8ec-4ff285b3a000",
    contentType: '["door/double sliding door", "door/triple sliding door"]'
},
{

    name: "移门",
    categoryId: "396574c7-c69d-4fe6-bdd7-69a7bf1d46d6",
    contentType: '["param door/sliding door"]'
}],
t.slabOpeningCategory = {

    name: "楼板开洞",
    categoryId: "b36f8317-5325-4494-8ea6-2dea6214eca2"
},
t.slabNicheCategory = {

    name: "地面下沉",
    categoryId: "a53257c9-90ae-436a-b507-dadaf102a265"
},
t.wallOpeningCategory = {

    name: "门洞",
    categoryId: "26551367-438b-4c92-841a-cd71b3b4c7d3"
},
t.wallNicheCategory = {

    name: "墙龛",
    categoryId: "e7085cba-bfac-4798-8998-14bca8202462"
},
t.flueCategory = {

    name: "烟道",
    categoryId: "4f7c6d7e-bf8a-410c-ab4e-629e5ddee821"
},
t.beamCategory = {

    name: "梁",
    categoryId: "0bdb1be3-7b6b-414d-a397-58c7bf3d46c7"
},
t.squareColumnCategory = {

    name: "方柱",
    categoryId: "701520d1-d990-4c8a-80b7-f5ba43d21eee",
    contentType: "build element/column - DIY - square",
    subContentType: "column - DIY - square"
},
t.roundColumnCategory = {

    name: "圆柱",
    categoryId: "701520d1-d990-4c8a-80b7-f5ba43d21eee",
    contentType: "build element/column - DIY - round",
    subContentType: "column - DIY - round"
},
t.riserCategory = {

    name: "包立管",
    categoryId: "4f7c6d7e-bf8a-410c-ab4e-629e5ddee821"
},
t.outletCategory = {

    name: "排污口",
    categoryId: "69d79188-e89f-46da-b1c9-ba52b9dfa5bc"
},
t.stairsCategory = {

    name: "楼梯",
    categoryId: "8f22eb93-fc0a-4b1e-9404-4bfeccb91d77",
    contentType: '["stair/stair - right-turn", "stair/stair - left-turn", "stair/spiral stair - right", "stair/straight stair", "stair/spiral stair - left"]'
},
t.accessoryCategories = [{

        name: "春节特辑",
        categoryId: "90206ef8-31f6-4ab4-a3f1-d8019be6e1d4",
        contentType: '["accessory/accessory - wall-attached", "accessory/accessory - on top of others", "accessory/accessory - floor-based", "accessory/accessory - ceiling-attached"]'
    },
{

    name: "圣诞特辑",
    categoryId: "f4359706-51c7-4c21-ad9e-72c4b64f426b",
    contentType: '["200 - on the floor", "300 - on top of others", "100 - rug", "400 - attach to wall", "500 - attach to ceiling"]'
},
{

    name: "装饰画",
    categoryId: "a511a0dd-1afd-4763-883e-1e83b5b582fd",
    contentType: ""
},
{

    name: "挂画",
    categoryId: "85278e9e-3e38-4070-a0a3-6a798ae51b7a",
    contentType: '["300 - on top of others", "art/art - wall-attached"]'
},
{

    name: "照片墙",
    categoryId: "8a0c7699-615e-468d-95f3-cf77008c3369",
    contentType: '["accessory/accessory - wall-attached"]'
},
{

    name: "摆画",
    categoryId: "eeae99c8-d581-4b97-a5f5-f2b17fbe81d4",
    contentType: '["300 - on top of others"]'
},
{

    name: "挂画—白模",
    categoryId: "707f485b-efa8-49e9-ad55-6ca04b8d564e",
    contentType: '["art/art - wall-attached"]'
},
{

    name: "墙壁饰品",
    categoryId: "98c15a1b-a4c7-493d-9b8b-d8495d0da465",
    contentType: ""
},
{

    name: "挂饰",
    categoryId: "8b070666-d82f-4aba-ac88-a4be3f28d619",
    contentType: '["accessory/accessory - wall-attached", "accessory/accessory - ceiling-attached"]'
},
{

    name: "钟表",
    categoryId: "b3545ac4-d6f1-464e-a6fe-0a489bd6fbbe",
    contentType: '["accessory/clock - wall-attached", "accessory/clock - on top of others", "accessory/clock - floor-based"]'
},
{

    name: "工艺品",
    categoryId: "c19c811d-a3df-416a-821f-a329abe74775",
    contentType: '["accessory/accessory - wall-attached"]'
},
{

    name: "挂钩",
    categoryId: "f1b598b0-22c9-4233-aade-b258ec7f1459",
    contentType: '["accessory/accessory - wall-attached"]'
},
{

    name: "搁板",
    categoryId: "71b4fa32-c8d9-4bd5-8f69-a783c3c6df82",
    contentType: '["accessory/accessory - wall-attached"]'
},
{

    name: "墙贴",
    categoryId: "3ed89a03-7d74-4d63-8feb-cd80c4c9354c",
    contentType: '["accessory/accessory - wall-attached"]'
},
{

    name: "台面摆饰",
    categoryId: "959bd90d-dd81-4435-8145-55577c3e2190",
    contentType: ""
},
{

    name: "摆件",
    categoryId: "8dad7ea1-10bd-4d53-94a9-897a4c851e65",
    contentType: '["accessory/accessory - on top of others"]'
},
{

    name: "玻璃器皿",
    categoryId: "4b156306-6b43-443f-b16d-9a2c4cbc6797",
    contentType: '["300 - on top of others"]'
},
{

    name: "金属器皿",
    categoryId: "ed06e748-b94a-4f49-af2f-cfd594f6be6c",
    contentType: '["300 - on top of others"]'
},
{

    name: "书本杂志",
    categoryId: "49801d4a-6610-4b95-80ef-557869ace825",
    contentType: '["300 - on top of others"]'
},
{

    name: "茶具",
    categoryId: "b66bcce5-a1e4-482d-a3f7-f0241a0d26a7",
    contentType: '["300 - on top of others"]'
},
{

    name: "雕塑",
    categoryId: "ce2e2f02-1418-4460-9efd-36ec43e21d91",
    contentType: '["200 - on the floor", "300 - on top of others"]'
},
{

    name: "烛台",
    categoryId: "d985a23e-f439-476c-a728-c5e4da38c01d",
    contentType: '["300 - on top of others"]'
},
{

    name: "食物",
    categoryId: "20b06d02-75d8-4d9d-807e-eb1eeb18826d",
    contentType: '["300 - on top of others"]'
},
{

    name: "陶瓷器皿",
    categoryId: "016fdf11-c4f6-453c-ae85-ed1075c20f18",
    contentType: '["200 - on the floor", "300 - on top of others"]'
},
{

    name: "相框/相册",
    categoryId: "ac53a7d3-6215-465d-a3b9-76fcf13d7568",
    contentType: '["300 - on top of others"]'
},
{

    name: "工艺品",
    categoryId: "f118f5f8-38f9-49d0-87be-16c35e96bb6c",
    contentType: '["300 - on top of others"]'
},
{

    name: "化妆品",
    categoryId: "bbbd6fb4-1ae5-484b-b22c-1e600eef954a",
    contentType: '["300 - on top of others"]'
},
{

    name: "桌面饰品",
    categoryId: "cfd8d0f6-7470-4965-add9-0a15fe717fa4",
    contentType: '["accessory/accessory - on top of others"]'
},
{

    name: "花瓶花器",
    categoryId: "d4d15cee-a23a-42b5-b536-710ee8df3bf8",
    contentType: '["accessory/accessory - on top of others"]'
},
{

    name: "地面摆饰",
    categoryId: "534c1acb-820c-4a20-8fe6-029291587c71",
    contentType: ""
},
{

    name: "工艺品",
    categoryId: "5365bf2d-0021-43ef-98c5-41c4ef524b5d",
    contentType: '["accessory/accessory - floor-based"]'
},
{

    name: "瓷器",
    categoryId: "ad927e3c-d082-43c4-8dba-e72ca43ba490",
    contentType: '["accessory/accessory - floor-based"]'
},
{

    name: "雕塑",
    categoryId: "08987ed4-4d00-4db4-87da-30ea0aaf1c45",
    contentType: '["accessory/accessory - floor-based"]'
},
{

    name: "雨具",
    categoryId: "26d585d0-ce18-4637-893f-1beb59862602",
    contentType: '["200 - on the floor"]'
},
{

    name: "儿童饰品",
    categoryId: "b5ce4b97-0559-4f0c-8943-cff23db93123",
    contentType: '["accessory/accessory - wall-attached", "accessory/accessory - on top of others", "accessory/accessory - floor-based"]'
},
{

    name: "玩具",
    categoryId: "16ccca13-ed62-43b4-8b13-995899aa846b",
    contentType: '["accessory/accessory - wall-attached", "accessory/accessory - on top of others", "accessory/accessory - floor-based", "accessory/accessory - ceiling-attached"]'
},
{

    name: "镜子",
    categoryId: "794dff6e-ffb9-4c92-b4d1-3bd473bc51cf",
    contentType: ""
},
{

    name: "落地镜",
    categoryId: "34af5d3e-b15b-4657-979e-6512bbeaac88",
    contentType: '["accessory/accessory - floor-based"]'
},
{

    name: "装饰镜",
    categoryId: "df3cebf5-3d83-4662-aa6e-fbc34f862858",
    contentType: '["mirror/floor-based mirror", "mirror/wall-attached mirror"]'
},
{

    name: "化妆镜",
    categoryId: "23513e07-c1a3-4438-b670-8cd9012f2de1",
    contentType: '["mirror/wall-attached mirror"]'
},
{

    name: "植物",
    categoryId: "c352426b-2cfd-4855-a75a-50014e437832",
    contentType: '["plants/plants - on top of others", "plants/plants - floor-based"]'
},
{

    name: "绿植",
    categoryId: "7126c163-836c-4fcd-be09-e612a06a2649",
    contentType: '["200 - on the floor", "300 - on top of others"]'
},
{

    name: "花卉",
    categoryId: "f168f93c-351e-4224-aa36-b08441933739",
    contentType: '["300 - on top of others"]'
},
{

    name: "干支",
    categoryId: "9647e1cb-dbbe-4d82-aa8e-68c393e77eb8",
    contentType: '["200 - on the floor", "300 - on top of others"]'
},
{

    name: "布艺软饰",
    categoryId: "5a525554-ea4f-478e-8da7-aba7ff7ef89c",
    contentType: ""
},
{

    name: "服饰",
    categoryId: "ec0f193c-3106-4638-99fe-05f89eea9f3b",
    contentType: ""
},
{

    name: "衣服",
    categoryId: "e1f5c160-05b6-43ef-86b0-6c89062acf41",
    contentType: '["accessory/clothes"]'
},
{

    name: "鞋子",
    categoryId: "a4cfbdc0-0113-46d6-a14a-60bc976ba931",
    contentType: '["accessory/clothes"]'
},
{

    name: "帽子",
    categoryId: "2051ff82-94e8-4320-bafb-846a333f8ddf",
    contentType: '["accessory/clothes"]'
},
{

    name: "围巾",
    categoryId: "ebb4b481-2ed5-4840-9127-397c0ea5fb51",
    contentType: '["accessory/clothes", "wardrobe/hanging clothes"]'
},
{

    name: "箱包",
    categoryId: "2c0c1fba-c7f9-4ff7-ad8b-231673d35dcc",
    contentType: '["accessory/accessory - floor-based"]'
},
{

    name: "珠宝首饰",
    categoryId: "d9152d12-53ed-441b-9ce5-fed409d07e5c",
    contentType: '["accessory/clothes"]'
},
{

    name: "布料",
    categoryId: "ddeb7227-0302-45a6-b506-5568533a7235",
    contentType: ""
},
{

    name: "窗帘布",
    categoryId: "5d6bead7-df6b-4e3b-9f64-37b738c2a280",
    contentType: '["material/cloth - matt finish", "material/frabic - smooth", "material/frabic - linen", "material/frabic - matt", "material/frabic - sheen", "material/frabic - flannel", "material/curtain cloth"]'
},
{

    name: "窗纱",
    categoryId: "082b8cb3-a3f6-45ce-a6bf-6b40ea7c31bd",
    contentType: '["material/curtain screen cloth"]'
},
{

    name: "地毯",
    categoryId: "192817bf-a904-466d-9964-73ab8a480181",
    contentType: ""
},
{

    name: "地毯",
    categoryId: "cabb5091-b54f-4fe9-b990-a7ac1b1b2803",
    contentType: '["rug/rug"]'
},
{

    name: "满铺地毯",
    categoryId: "30846dc4-25a7-4fab-8ec2-135a7b34b241",
    contentType: '["material/wall to wall carpet"]'
},
{

    name: "地毯-白模",
    categoryId: "d25fee7d-bec0-4803-beef-a25f8b128c86",
    contentType: '["rug/rug"]'
},
{

    name: "抱枕/靠垫",
    categoryId: "f16360fe-c78b-4bc5-818d-1f8a48d45bb6",
    contentType: '["accessory/pillow"]'
},
{

    name: "服饰",
    categoryId: "3d811ac2-3098-44a4-9ec0-746120e73015",
    contentType: '["wardrobe/hanging clothes", "accessory/clothes"]'
},
{

    name: "床品",
    categoryId: "411ca374-ef56-4ddf-a686-9407c6789b16",
    contentType: '["accessory/pillow", "accessory/bedding", "accessory/accessory - on top of others"]'
},
{

    name: "坐垫/沙发垫",
    categoryId: "aa69f258-ac0d-4991-9759-5bbf01c14595",
    contentType: '["300 - on top of others"]'
},
{

    name: "窗帘",
    categoryId: "53684559-db2b-4112-9e33-8f07e7625a09",
    contentType: '["curtain/curtain"]'
},
{

    name: "窗帘盒",
    categoryId: "a0bcd423-4ae4-4f5c-81d6-445a909cc7d9",
    contentType: '["curtain box"]'
},
{

    name: "单帘",
    categoryId: "6c430954-80d4-4f4b-928c-da31f256b5ee",
    contentType: '["curtain/single curtain"]'
},
{

    name: "双帘",
    categoryId: "d156b1d8-8891-4452-b685-41305ca80864",
    contentType: '["curtain/curtain"]'
},
{

    name: "窗帘-白模",
    categoryId: "122080c4-4e22-4eb5-bde2-13bb1318fd16",
    contentType: '["curtain/curtain"]'
},
{

    name: "文体",
    categoryId: "1af99bc9-4134-4c75-b640-703b0bdf55ca",
    contentType: ""
},
{

    name: "健身器材",
    categoryId: "296cd6cd-ea8d-4ff2-a2c9-cc3a24be4cc0",
    contentType: '["accessory/accessory - wall-attached", "accessory/accessory - on top of others", "accessory/accessory - floor-based", "accessory/accessory - ceiling-attached"]'
},
{

    name: "乐器",
    categoryId: "cbe71e44-7998-4598-b8a4-784cdb0aee4d",
    contentType: '["recreation/musical instrument"]'
},
{

    name: "配饰",
    categoryId: "3cb54cc1-63ff-4670-b6f5-21deb7f06e2e",
    contentType: ""
},
{

    name: "壁炉",
    categoryId: "fb405dda-afe1-476e-93ab-d8c97189b57b",
    contentType: '["build element/fireplace"]'
},
{

    name: "餐厨用具",
    categoryId: "487cf3c3-3dcb-4a71-b222-ce6880057ef4",
    contentType: '["accessory/kitchen decoration-horizontal", "accessory/kitchen decoration-wall attached"]'
},
{

    name: "餐具",
    categoryId: "642b2c31-4dc9-4880-9308-d225a7f876ca",
    contentType: '["300 - on top of others"]'
},
{

    name: "水杯水壶",
    categoryId: "f4af0510-b43c-483b-8acf-093a4ee3ab74",
    contentType: '["300 - on top of others"]'
},
{

    name: "酒杯酒具",
    categoryId: "0f037a42-16d5-4dfd-94f6-db925213dc0d",
    contentType: '["300 - on top of others"]'
},
{

    name: "烹饪用具",
    categoryId: "0bde6823-a27c-47fb-9f4f-758e2ca6cb1e",
    contentType: '["300 - on top of others"]'
},
{

    name: "烧烤/烘焙用具",
    categoryId: "88f91cda-c91d-4e1c-adf0-c1f917f7afe4",
    contentType: '["300 - on top of others"]'
},
{

    name: "厨用储物",
    categoryId: "0dc7f0c8-c783-47f5-88bb-06619d59cc7b",
    contentType: '["300 - on top of others"]'
},
{

    name: "鱼缸/水族",
    categoryId: "3d640a95-d571-4b51-8e98-dc9047848eac",
    contentType: '["200 - on the floor", "300 - on top of others"]'
},
{

    name: "鱼缸",
    categoryId: "980679a8-14e0-4d4e-8e2a-f3723982e950",
    contentType: '["300 - on top of others"]'
},
{

    name: "水族",
    categoryId: "05991db7-b2cd-4746-91bf-1329fce0671a",
    contentType: '["200 - on the floor"]'
},
{

    name: "Logo",
    categoryId: "e39a0610-3c93-4694-ac9b-887df419f07e",
    contentType: '["300 - on top of others"]'
},
{

    name: "收纳置物",
    categoryId: "d149680f-c406-4b60-a7da-d0e29dca357a",
    contentType: ""
},
{

    name: "晾晒用具",
    categoryId: "db83198b-5ebd-4aad-9c17-a568777e8506",
    contentType: '["accessory/accessory - floor-based", "accessory/accessory - ceiling-attached"]'
},
{

    name: "收纳用具",
    categoryId: "a8cd8d5a-de58-4d57-9407-333b04ada221",
    contentType: '["accessory/accessory - on top of others", "accessory/accessory - floor-based"]'
}],
t.bedCategories = [{

        name: "床",
        categoryId: "7940764e-c0b2-4183-bf54-5e631c9e283d",
        contentType: ""
    },
{

    name: "床组合",
    categoryId: "3fdc70e6-c2b2-41db-bfe9-b43eb3ccdc4a",
    contentType: '["bed/bed set"]'
},
{

    name: "单人床",
    categoryId: "24670bf9-9c9f-41ae-b190-f5f65eab4ddb",
    contentType: '["bed/single bed"]'
},
{

    name: "双人床",
    categoryId: "41ac92b5-5f88-46d0-a59a-e1ed31739154",
    contentType: '["bed/queen-size bed", "bed/king-size bed"]'
},
{

    name: "豪华大床",
    categoryId: "bb8b2c7e-cc9e-4e4e-a208-d76cb1dd6e11",
    contentType: '["bed/king-size bed"]'
},
{

    name: "儿童床",
    categoryId: "8f58f84c-1424-4aaf-aef5-62ae1da722ab",
    contentType: '["bed/queen-size bed", "bed/matress", "bed/bed set", "bed/king-size bed", "bed/crib", "bed/single bed"]'
},
{

    name: "婴儿床",
    categoryId: "e5118969-c2ae-494a-b63c-a80b0a6c163d",
    contentType: '["bed/crib"]'
},
{

    name: "高低床",
    categoryId: "4909c460-b0f0-4cd1-af59-4898c310f3f5",
    contentType: '["bed/single bed"]'
},
{

    name: "多功能床",
    categoryId: "cc650fc9-02f3-47b0-b86e-1a2430c07059",
    contentType: '["bed/queen-size bed", "bed/king-size bed", "bed/single bed"]'
},
{

    name: "床垫",
    categoryId: "068b6f3a-95e7-4515-b0f2-15568008e3dc",
    contentType: '["300 - on top of others"]'
},
{

    name: "床架",
    categoryId: "df5ff4d8-0524-42e5-beed-73ea20ac706f",
    contentType: '["bed/queen-size bed", "bed/matress", "bed/bed set", "bed/king-size bed", "bed/crib", "bed/single bed"]'
},
{

    name: "床榻/榻",
    categoryId: "b49c7307-ee82-4a01-87c1-8e40b588e278",
    contentType: ""
},
{

    name: "罗汉床/榻",
    categoryId: "6846f3f3-5e2c-465a-b1fc-f04b667626ef",
    contentType: '["bed/single bed"]'
},
{

    name: "贵妃床/塌",
    categoryId: "366814a5-60f2-4b79-a741-69f4a03a1f37",
    contentType: '["bed/single bed"]'
},
{

    name: "组合床",
    categoryId: "0e544b85-dd5f-49d7-a569-768ff4c1bba1",
    contentType: '["bed/bed set"]'
}],
t.sofaCategories = [{

        name: "沙发",
        categoryId: "aef0c5c0-3f1b-4bce-9c11-785ab527a0e1",
        contentType: ""
    },
{

    name: "沙发组合",
    categoryId: "60bfe515-9648-4ed1-873f-0b5243b55dff",
    contentType: '["sofa/ multi seat sofa"]'
},
{

    name: "单人沙发",
    categoryId: "c2dcb449-4729-4cfe-9e38-1fc1453211a5",
    contentType: '["sofa/single seat sofa"]'
},
{

    name: "双人沙发",
    categoryId: "a5af8349-bd50-46aa-b97a-2940125aafae",
    contentType: '["sofa/double seat sofa"]'
},
{

    name: "三人沙发",
    categoryId: "d2a64592-caa7-4ab1-877e-561323315774",
    contentType: '["sofa/ multi seat sofa"]'
},
{

    name: "多人沙发",
    categoryId: "81780f40-fa53-41c3-8579-65706f4ad50d",
    contentType: '["sofa/ multi seat sofa"]'
},
{

    name: "懒人沙发",
    categoryId: "182f769f-981f-4a8e-9aef-7efe9917cf19",
    contentType: '["sofa/single seat sofa"]'
},
{

    name: "L型沙发",
    categoryId: "58b818d4-2750-4ed9-bcde-59fb7c351769",
    contentType: '["sofa/left corner sofa", "sofa/right corner sofa", "sofa/type L sofa"]'
},
{

    name: "U型沙发",
    categoryId: "ad3a29e8-8c78-449c-83be-751954a0837a",
    contentType: '["sofa/ multi seat sofa"]'
},
{

    name: "沙发贵妃椅",
    categoryId: "cb8152d7-710f-4b4d-9ced-9a979899fc62",
    contentType: '["sofa/lounge chair"]'
},
{

    name: "沙发床",
    categoryId: "8af2ca69-29dd-48b7-bece-8550ce5cc20d",
    contentType: '["sofa/sofa bed"]'
}],
t.cabinetShelfTableCategories = [{

        name: "柜/架/几",
        categoryId: "79683504-511b-48ea-beac-24803f4b975b",
        contentType: ""
    },
{

    name: "电视柜组合",
    categoryId: "77dcb397-256e-4d0f-95d1-e1f4b2bf1317",
    contentType: '["media unit/wall-attached media unit", "media unit/floor-based media unit"]'
},
{

    name: "床头柜",
    categoryId: "89404b8a-5bb6-42cf-95fa-73c9bfba4c97",
    contentType: '["table/night table"]'
},
{

    name: "衣柜",
    categoryId: "2dd2368f-a3eb-43c2-8a6b-d585cd19d9a6",
    contentType: '["storage unit/dresser", "storage unit/armoire - L shaped", "storage unit/armoire", "storage unit/stackable storage unit", "storage unit/wall-attached storage unit", "storage unit/floor-based storage unit", "storage unit/ceiling-attached storage unit"]'
},
{

    name: "电视柜",
    categoryId: "a1804c08-fbdc-4696-9c38-3d3b143c1b02",
    contentType: '["media unit/wall-attached media unit", "media unit/floor-based media unit"]'
},
{

    name: "书柜/架",
    categoryId: "4d6b6bca-a281-47e1-a124-b2abe84ca09a",
    contentType: ""
},
{

    name: "书柜",
    categoryId: "0b71b677-e56e-4f5e-8e71-e675ea9a786b",
    contentType: '["cabinet/bookcase - L shaped", "cabinet/floor-based cabinet"]'
},
{

    name: "书架",
    categoryId: "f46d6117-fbfc-4580-b238-7b27d9d7d832",
    contentType: '["shelf/book shelf"]'
},
{

    name: "酒柜",
    categoryId: "9e33036f-777c-4ef2-b7ea-e4189f1bf107",
    contentType: '["cabinet/hutch&buffet"]'
},
{

    name: "餐边柜",
    categoryId: "2e336e49-2a54-46cb-bcee-67d2e5361e61",
    contentType: '["cabinet/hutch&buffet"]'
},
{

    name: "间厅柜/玄关柜",
    categoryId: "ca571dee-a41f-4289-a191-25007d4d5c37",
    contentType: '["cabinet/floor-based cabinet"]'
},
{

    name: "壁柜",
    categoryId: "28be6967-7122-4101-82c8-88f0daadaa5c",
    contentType: '["cabinet/light board", "cabinet/param body", "cabinet/param deco panel", "cabinet/wall-attached cabinet", "cabinet/cupboard-cabinet", "cabinet/hutch&buffet", "cabinet/zip board I", "cabinet/bookcase - L shaped", "cabinet/floor-based cabinet", "cabinet/zip board L", "cabinet/param door", "cabinet/floor-based kitchen cabinet"]'
},
{

    name: "鞋柜",
    categoryId: "14d0d6c8-6857-4bbf-8c4a-26bf6c25c968",
    contentType: '["cabinet/hutch&buffet"]'
},
{

    name: "儿童柜类",
    categoryId: "41115241-95b4-4805-8c82-b1651990407b",
    contentType: '["storage unit/dresser", "storage unit/armoire - L shaped", "storage unit/armoire", "storage unit/stackable storage unit", "storage unit/wall-attached storage unit", "cabinet/bookcase - L shaped", "table/night table", "storage unit/floor-based storage unit", "storage unit/ceiling-attached storage unit"]'
},
{

    name: "角柜/架",
    categoryId: "ec54f320-f031-49b8-87f9-6298270bb4e1",
    contentType: ""
},
{

    name: "角柜",
    categoryId: "2bce7083-bfb7-4a1d-88b4-807c553e8835",
    contentType: '["cabinet/floor-based cabinet"]'
},
{

    name: "角架",
    categoryId: "eecf4683-b6b3-4749-bf54-537238ffac37",
    contentType: '["shelf/book shelf", "shelf/decorative shelf"]'
},
{

    name: "边柜",
    categoryId: "ce4d79f2-546b-46c3-97b5-7c69c2137780",
    contentType: '["cabinet/floor-based cabinet"]'
},
{

    name: "饰物柜",
    categoryId: "c3df3303-d48b-49f9-a9db-1c60f3d46964",
    contentType: '["cabinet/floor-based cabinet"]'
},
{

    name: "置物架",
    categoryId: "0a5c9dd8-da3e-4e3e-82f9-e6e98941dc91",
    contentType: '["shelf/decorative shelf"]'
},
{

    name: "装饰架",
    categoryId: "78254347-9b60-4e74-ae7e-d0e31dd264e1",
    contentType: '["cabinet/light board", "cabinet/param body", "cabinet/param deco panel", "cabinet/wall-attached cabinet", "cabinet/cupboard-cabinet", "cabinet/hutch&buffet", "cabinet/zip board I", "cabinet/bookcase - L shaped", "cabinet/floor-based cabinet", "cabinet/zip board L", "cabinet/param door", "cabinet/floor-based kitchen cabinet"]'
},
{

    name: "斗柜",
    categoryId: "1462419b-2462-4632-aaaa-246285c9c07f",
    contentType: '["storage unit/dresser"]'
},
{

    name: "角几/边几",
    categoryId: "5ad47fd2-b143-4af2-9961-e88a57b4a337",
    contentType: '["table/side table"]'
},
{

    name: "茶几",
    categoryId: "9eaee326-16c4-4244-87d5-38e7b57a4e38",
    contentType: '["table/coffee table - rectangular", "table/coffee table - round", "table/coffee table - irregular shape"]'
},
{

    name: "咖啡桌/咖啡几/休闲几",
    categoryId: "5b4c3257-493d-493f-a5b4-af4eca884fc5",
    contentType: ""
},
{

    name: "咖啡桌",
    categoryId: "1c76e5ab-df3a-4334-aed3-64b8ed7d39fb",
    contentType: '["table/coffee table - rectangular", "table/coffee table - round", "table/coffee table - irregular shape"]'
},
{

    name: "咖啡几",
    categoryId: "03999881-7cd8-4fe8-9445-5a7b636ff7c1",
    contentType: '["table/coffee table - rectangular", "table/coffee table - round", "table/coffee table - irregular shape"]'
},
{

    name: "休闲几",
    categoryId: "e9839521-1e30-489f-ab81-2e101c6900b1",
    contentType: '["table/side table"]'
},
{

    name: "套几",
    categoryId: "8d3ac449-fb6a-4a58-aaa9-c1c909adfecf",
    contentType: '["table/side table"]'
},
{

    name: "衣帽架",
    categoryId: "fd556cb2-0677-4e11-961c-497375ae1f29",
    contentType: '["shelf/decorative shelf"]'
},
{

    name: "博古架",
    categoryId: "769ccbce-3fc7-4346-b652-bb41a8b696a9",
    contentType: '["shelf/decorative shelf"]'
},
{

    name: "花几/香几",
    categoryId: "d27ad798-da7c-4e05-9eb6-74715dc0e4e5",
    contentType: '["shelf/book shelf", "shelf/decorative shelf"]'
},
{

    name: "儿童架",
    categoryId: "76ed61b1-acb6-4ca3-80b1-5a4d467f7ecd",
    contentType: '["storage unit/dresser", "storage unit/armoire - L shaped", "storage unit/armoire", "storage unit/stackable storage unit", "storage unit/wall-attached storage unit", "storage unit/floor-based storage unit", "storage unit/ceiling-attached storage unit"]'
},
{

    name: "壁炉柜",
    categoryId: "419932bc-92f1-4d3b-94b0-fa0f1b3a5a8f",
    contentType: '["cabinet/floor-based cabinet"]'
},
{

    name: "炕几/床几",
    categoryId: "29f336ea-3bae-4127-b589-eb5a89b25f39",
    contentType: '["300 - on top of others"]'
},
{

    name: "简易衣柜",
    categoryId: "1d3ef10c-d00b-43bb-9925-d2af69d43bb1",
    contentType: '["storage unit/armoire"]'
}],
t.tableCategories = [{

        name: "桌几",
        categoryId: "0d1d0a10-ff32-4eae-a4f8-9a310db5f51c",
        contentType: ""
    },
{

    name: "书桌椅组合",
    categoryId: "19242f09-0e3a-4aba-a8f8-48d51a552555",
    contentType: '["table/desk set"]'
},
{

    name: "梳妆台组合",
    categoryId: "dfc5d08b-cd8d-41e0-8f74-13dbb125e321",
    contentType: '["table/dresser set"]'
},
{

    name: "书桌/书台",
    categoryId: "5c76d84c-aa8c-4bb8-88fc-cbf8da81be71",
    contentType: '["table/desk"]'
},
{

    name: "梳妆台",
    categoryId: "469c4481-d969-416f-8796-988cc28ca9c3",
    contentType: '["table/dresser"]'
},
{

    name: "餐桌",
    categoryId: "9161c9e8-49e8-48bd-9ee8-0c75dd267413",
    contentType: '["table/dining table - square", "table/dining table - round"]'
},
{

    name: "餐桌椅组合",
    categoryId: "be0ae0e8-8a7c-4d85-9d33-ea0d0e6d2a1d",
    contentType: '["table/dining table"]'
},
{

    name: "麻将桌",
    categoryId: "ed304158-1586-456c-ae38-de9674edd90f",
    contentType: '["table/majiang table"]'
},
{

    name: "八仙桌",
    categoryId: "15fc9ef6-d7ab-4b85-8734-c1b0c0754bb2",
    contentType: '["table/dining table - square", "table/dining table - round"]'
},
{

    name: "吧台/岛台",
    categoryId: "20cffbc8-c1b6-4bab-b279-cd07d0e1c493",
    contentType: '["table/table"]'
},
{

    name: "餐车",
    categoryId: "eb46f5dc-f3e8-43f6-9cc4-f1bf45d44887",
    contentType: '["table/kitchen kart"]'
},
{

    name: "儿童桌椅",
    categoryId: "9e3580ed-915c-4851-8564-cd869c402983",
    contentType: '["chair/chair", "table/table"]'
},
{

    name: "茶台",
    categoryId: "bdef9ccf-12c6-4058-afc0-2d91bbd5b96b",
    contentType: ""
},
{

    name: "茶台/茶海",
    categoryId: "2260695d-c2a1-4a08-a06c-b3be36a4e5d1",
    contentType: '["table/side table"]'
},
{

    name: "茶桌",
    categoryId: "e3b9dbdf-8fd6-4754-b2a2-3fa63c3ab61c",
    contentType: '["table/side table"]'
},
{

    name: "玄关台",
    categoryId: "f82c8374-c11d-4b50-b812-f636840ae94c",
    contentType: '["table/console table"]'
}],
t.chairCategories = [{

        name: "椅类",
        categoryId: "572e4d1f-266a-4a86-9a47-92ef5b7045b0",
        contentType: ""
    },
{

    name: "休闲桌椅组合",
    categoryId: "04d432a0-c37a-4a14-8d27-1820a286e702",
    contentType: '["chair/chair"]'
},
{

    name: "书椅",
    categoryId: "6b1f9a31-9363-4e63-ae8d-28b5277aebf0",
    contentType: '["chair/chair"]'
},
{

    name: "电脑椅",
    categoryId: "150d721b-609a-436c-be47-bb2cf2bfb30c",
    contentType: '["chair/chair", "chair/armchair"]'
},
{

    name: "梳妆椅/梳妆凳",
    categoryId: "f331fca6-cb56-490c-8a71-14fda4546495",
    contentType: ""
},
{

    name: "梳妆椅",
    categoryId: "5f38bce6-8bd2-4d41-bdbc-e76cbc87d309",
    contentType: '["chair/chair", "chair/armchair"]'
},
{

    name: "梳妆凳",
    categoryId: "509c9c2e-90ba-46f5-88ec-ad78e228a744",
    contentType: '["chair/chair"]'
},
{

    name: "休闲椅",
    categoryId: "f2c08afc-68c8-42a7-b62c-1b648f87edba",
    contentType: '["chair/chair", "chair/armchair"]'
},
{

    name: "按摩椅",
    categoryId: "126722b5-f356-467f-8c8c-814bb0a20f05",
    contentType: '["chair/armchair"]'
},
{

    name: "摇椅",
    categoryId: "23f59e7f-c74d-42a6-9ce1-098174e26d78",
    contentType: '["chair/armchair"]'
},
{

    name: "折叠椅",
    categoryId: "60f05ae9-077f-4b52-905d-31fb5a4d5998",
    contentType: '["chair/chair"]'
},
{

    name: "餐椅",
    categoryId: "30c7fefc-a32e-48e1-9458-dfab61595dc7",
    contentType: '["chair/chair", "chair/armchair"]'
},
{

    name: "吧椅",
    categoryId: "6f6caf36-5e5d-49d9-ba50-b76aaee86073",
    contentType: '["chair/bar chair"]'
},
{

    name: "躺椅",
    categoryId: "1de7612f-f4a9-4d48-9542-a3310a713433",
    contentType: '["chair/chair"]'
},
{

    name: "吊椅",
    categoryId: "ca5d3593-70ff-4383-b98f-9230fdceae5d",
    contentType: '["chair/chair"]'
},
{

    name: "经典中式椅",
    categoryId: "cadcadf5-c3b6-4067-9c50-c20e8a78fde4",
    contentType: ""
},
{

    name: "圈椅",
    categoryId: "25dedc25-ce06-4f0a-a05f-58232ba34eaa",
    contentType: '["chair/armchair"]'
},
{

    name: "围椅",
    categoryId: "6c5f2c82-db0c-403b-8fa4-1dec57e527a8",
    contentType: '["chair/armchair"]'
},
{

    name: "交椅",
    categoryId: "f0f160bf-8267-4cad-a0f0-9da517a1ae8f",
    contentType: '["chair/armchair"]'
},
{

    name: "太师椅",
    categoryId: "955a9edf-0696-4f00-9b16-9ffc7f918b91",
    contentType: '["chair/armchair"]'
},
{

    name: "其他中式椅",
    categoryId: "1c1177a0-01db-40d5-830c-5f320a72e637",
    contentType: '["chair/chair", "chair/armchair"]'
}],
t.bathCategories = [{

        name: "卫浴",
        categoryId: "0a05d677-4fca-4a60-a369-07336b2a7c27",
        contentType: ""
    },
{

    name: "全封闭淋浴房",
    categoryId: "0f3cda03-e5ce-45ce-8205-777c88e04d4f",
    contentType: '["shower/fully enclosed shower"]'
},
{

    name: "浴室柜",
    categoryId: "87de0e2d-8542-4f5d-bb37-5726dbee695b",
    contentType: '["basin/floor-based double basin with cabinet", "vanity/single vanity - wall-attached", "basin/floor-based single basin with cabinet"]'
},
{

    name: "浴室镜",
    categoryId: "5e93a4a0-fbeb-442a-ae3a-442e004d9575",
    contentType: '["mirror/wall-attached mirror"]'
},
{

    name: "侧柜",
    categoryId: "c36cc781-8d4f-496e-a10c-2a19d96317f3",
    contentType: '["cabinet/light board", "cabinet/param body", "cabinet/param deco panel", "cabinet/wall-attached cabinet", "cabinet/cupboard-cabinet", "cabinet/hutch&buffet", "cabinet/zip board I", "cabinet/bookcase - L shaped", "cabinet/floor-based cabinet", "cabinet/zip board L", "cabinet/param door", "cabinet/floor-based kitchen cabinet"]'
},
{

    name: "开放柜",
    categoryId: "c01efc22-3450-42da-9954-da821dd65f33",
    contentType: '["cabinet/floor-based cabinet"]'
},
{

    name: "边柜",
    categoryId: "a76de286-1ce2-4c63-ae84-0201e1c68015",
    contentType: '["cabinet/floor-based cabinet"]'
},
{

    name: "马桶柜",
    categoryId: "5c67a0a8-cd93-421c-8ae0-3ef2c60aaf7c",
    contentType: '["cabinet/light board", "cabinet/param body", "cabinet/param deco panel", "cabinet/wall-attached cabinet", "cabinet/cupboard-cabinet", "cabinet/hutch&buffet", "cabinet/zip board I", "cabinet/bookcase - L shaped", "cabinet/floor-based cabinet", "cabinet/zip board L", "cabinet/param door", "cabinet/floor-based kitchen cabinet"]'
},
{

    name: "阳台柜",
    categoryId: "4a3180da-4bba-448a-a666-e5bda590fcf4",
    contentType: '["cabinet/balcony-cabinet"]'
},
{

    name: "主柜",
    categoryId: "64880d8a-9a44-4d0e-b704-e29903b718da",
    contentType: '["cabinet/bathroom-cabinet"]'
},
{

    name: "镜柜",
    categoryId: "788625f2-f9c6-423b-a799-a49aa8412b18",
    contentType: '["cabinet/bathroom-cabinet"]'
},
{

    name: "高柜",
    categoryId: "84fa847a-86d0-43ad-9ba1-d31fd3e58fb8",
    contentType: '["cabinet/floor-based cabinet"]'
},
{

    name: "地柜",
    categoryId: "7b7d75de-673e-4888-b9f5-c314858a8d95",
    contentType: '["cabinet/floor-based cabinet"]'
},
{

    name: "台盆",
    categoryId: "37c714c0-2428-43ca-b487-2c34af4819fc",
    contentType: '["basin/floor-based double basin with cabinet", "basin/double basin - on top of others", "basin/floor-based single basin with cabinet", "basin/single basin - on top of others"]'
},
{

    name: "半开放淋浴房",
    categoryId: "07da65c6-b306-4030-97e1-c6e897751ae5",
    contentType: '["shower/wall-attached shower room", "shower/ceiling-attached shower head", "shower/wall-attached shower head", "shower/floor based shower room", "shower/shower screen"]'
},
{

    name: "浴缸",
    categoryId: "49d4a12a-dade-4ea1-bb97-68139ccac840",
    contentType: '["bath/drop-in bath", "bath/freestanding bath"]'
},
{

    name: "马桶",
    categoryId: "35ecf86f-7794-4e95-a411-5972f8b220de",
    contentType: '["toilet/floor-based toilet", "toilet/wall-attached toilet"]'
},
{

    name: "地排马桶",
    categoryId: "087cf1ce-df43-478f-842e-fe3199822ac6",
    contentType: '["toilet/floor-based toilet"]'
},
{

    name: "墙排马桶",
    categoryId: "323958bf-973b-4f7d-bffe-be8a1e13887a",
    contentType: '["toilet/wall-attached toilet"]'
},
{

    name: "花洒",
    categoryId: "da611a1c-3e16-427a-aaf4-11a9ca12c5fe",
    contentType: '["shower/ceiling-attached shower head", "shower/wall-attached shower head"]'
},
{

    name: "五金及其他",
    categoryId: "9206816a-4d71-4fe6-bebd-401d5d05d960",
    contentType: '["build element/floor drain", "accessory/bathroom accessory - on top of others", "attachment/taps", "accessory/bathroom accessory - wall-attached", "attachment/countertop", "accessory/bathroom accessory - ceiling-attached"]'
},
{

    name: "拖布池",
    categoryId: "26d19324-6a33-43b5-ac45-1d48108d3cb9",
    contentType: '["pool/mop-pool"]'
},
{

    name: "浴室柜组合",
    categoryId: "bb477a34-dd3c-4f55-bdde-ce371d3c9bce",
    contentType: '["basin/floor-based double basin with cabinet", "basin/floor-based single basin with cabinet"]'
},
{

    name: "卫浴配饰",
    categoryId: "76b88f24-d11a-47e3-9e7c-5a4e8cd273df",
    contentType: '["accessory/bathroom accessory - on top of others", "accessory/bathroom accessory - floor-based", "accessory/bathroom accessory - wall-attached"]'
},
{

    name: "智能马桶盖",
    categoryId: "d8385ca2-4c60-42a3-87ac-a426984bccd0",
    contentType: '["300 - on top of others"]'
},
{

    name: "蹲便器",
    categoryId: "85e8e2b0-f122-4514-a10a-e030d59281bf",
    contentType: '["toilet/floor-based toilet"]'
},
{

    name: "洗手台",
    categoryId: "2c5b5b49-6448-4e46-8a24-3c69b589e8e4",
    contentType: '["cabinet/floor-based cabinet"]'
},
{

    name: "台盆单盆",
    categoryId: "ae547370-7cd1-426d-8587-6b8f17d63ac6",
    contentType: '["basin/single basin"]'
},
{

    name: "嵌入式电器",
    categoryId: "f13cab3a-04fd-4e0a-8ef6-ba1b077c1e16",
    contentType: ""
},
{

    name: "洗衣机",
    categoryId: "46ec7594-e12e-488d-8421-626f1e78709a",
    contentType: '["embedded appliances/Washer"]'
},
{

    name: "烘干机",
    categoryId: "ca2291f8-514f-40c0-8726-7d96ad81a984",
    contentType: '["embedded appliances/Dryer"]'
},
{

    name: "厨卫灯具",
    categoryId: "07df1dad-f651-457d-9595-130131ac3906",
    contentType: '["lighting/ceiling light", "appliance/bathroom heater with light"]'
}],
t.kitchenApplianceCategories = [{

        name: "厨房电器",
        categoryId: "e3704521-7458-49ee-b7b6-4f6fad267a26",
        contentType: '["appliance/appliance - ceiling-attached", "appliance/appliance - wall-attached", "appliance/appliance - floor-based", "appliance/appliance - on top of others"]'
    },
{

    name: "厨房电器",
    categoryId: "ac8b95bb-ae2b-4410-bdcb-4bb2b259b78d",
    contentType: '["appliance/appliance - on top of others"]'
},
{

    name: "厨房电器",
    categoryId: "d27f652f-3e46-4f2f-afc7-81cef439e552",
    contentType: '["appliance/appliance - on top of others"]'
},
{

    name: "厨卫电器",
    categoryId: "07216d28-5f49-410e-9518-3c16b813beb5",
    contentType: ""
},
{

    name: "侧吸抽油烟机",
    categoryId: "b6b21261-de9d-416d-ba86-b2a2aa550253",
    contentType: '["appliance/ventilation - wall-attached"]'
},
{

    name: "顶吸抽油烟机",
    categoryId: "3ab51d4f-751d-41a6-b8f6-41d6ee80905d",
    contentType: '["appliance/ventilation - ceiling-attached"]'
},
{

    name: "热水器",
    categoryId: "616665ad-2f32-4126-af92-e103b93f20bd",
    contentType: ""
},
{

    name: "电热水器",
    categoryId: "1cfa8cb2-25fe-4087-8eb1-ffa41537db5f",
    contentType: '["appliance/water heater - gas", "appliance/water heater - electrical"]'
},
{

    name: "燃气热水器",
    categoryId: "cf2ea300-62b9-43a9-9d80-715053d8a2da",
    contentType: '["appliance/water heater - gas"]'
},
{

    name: "洗碗机",
    categoryId: "7c5bb49e-5138-4961-8052-a40c05e0f128",
    contentType: '["appliance/appliance - floor-based"]'
},
{

    name: "消毒碗柜",
    categoryId: "edf508ee-39b5-4102-8d1d-e76557145734",
    contentType: '["appliance/appliance - floor-based"]'
},
{

    name: "厨卫小家电",
    categoryId: "f494b1b7-2cae-4343-a406-fc9c98e5671b",
    contentType: ""
},
{

    name: "榨汁机",
    categoryId: "fe15a7e6-bd09-481b-a6c8-4884526708d2",
    contentType: '["appliance/appliance - on top of others"]'
},
{

    name: "咖啡机",
    categoryId: "8b0e928a-e79e-45c6-89bf-68b11e572965",
    contentType: '["accessory/accessory - on top of others"]'
},
{

    name: "电饭煲",
    categoryId: "eaf71a21-1e75-4c83-ac45-f678399b7fb7",
    contentType: '["appliance/appliance - on top of others"]'
},
{

    name: "厨宝",
    categoryId: "cc465253-904c-4e01-a052-a1bf1692a420",
    contentType: '["appliance/appliance - wall-attached"]'
},
{

    name: "蒸箱",
    categoryId: "2b0a4f07-e014-4266-965c-0936bbad7e84",
    contentType: '["appliance/appliance - on top of others"]'
},
{

    name: "烤箱",
    categoryId: "c3cbfbd5-0b11-4bb3-86cd-00cc28790666",
    contentType: '["appliance/appliance - on top of others"]'
},
{

    name: "电磁炉",
    categoryId: "d91bcc59-bfd2-4406-b042-1c9eeb0b3ff1",
    contentType: '["appliance/appliance - on top of others"]'
},
{

    name: "微波炉",
    categoryId: "8cb72911-6a43-4dc2-ad44-a2e6a2838f67",
    contentType: '["appliance/appliance - on top of others"]'
},
{

    name: "饮水机",
    categoryId: "14c2c236-18a1-4b0b-9777-e0a3db5cb7c4",
    contentType: '["appliance/appliance - floor-based"]'
},
{

    name: "净水器",
    categoryId: "1522cd61-1747-41d6-b733-d438fc1ceba0",
    contentType: '["appliance/appliance - wall-attached"]'
},
{

    name: "灶具",
    categoryId: "b5701850-888c-4724-b57d-65132db34495",
    contentType: ""
},
{

    name: "灶台",
    categoryId: "d7aaed16-5eb1-4968-8bd5-fdb773ca7be3",
    contentType: '["appliance/range & cooktop"]'
},
{

    name: "集成灶",
    categoryId: "fd37ddcd-c804-4387-9ac3-e02dcc32cb8f",
    contentType: '["appliance/range & cooktop"]'
},
{

    name: "嵌入式电器",
    categoryId: "6e16aa46-5a81-42b9-98c8-368525418bfd",
    contentType: ""
},
{

    name: "烤箱",
    categoryId: "50578b76-4993-439a-b272-068e8d39410a",
    contentType: '["embedded appliances/Oven"]'
},
{

    name: "蒸箱",
    categoryId: "1a1c3e45-e133-48bd-9397-988a1573cb26",
    contentType: '["embedded appliances/Steamingoven"]'
},
{

    name: "洗碗机",
    categoryId: "44618cbd-91e9-412c-8fcf-d5d3a9e72d00",
    contentType: '["embedded appliances/Dishwasher"]'
},
{

    name: "消毒柜",
    categoryId: "b36e3d50-a625-45fc-84ff-224f585dedef",
    contentType: '["embedded appliances/Sterilization Cabinet"]'
},
{

    name: "微波炉",
    categoryId: "00a61860-c0b8-471c-8424-43f0d1eda1cd",
    contentType: '["embedded appliances/Microwave Oven"]'
},
{

    name: "蒸烤套装",
    categoryId: "17c50b8d-ad40-4f8d-a358-2cef366324ab",
    contentType: '["embedded appliances/combi steam oven"]'
}],
t.chandelierCategories = [{

        name: "吊灯",
        categoryId: "e7a0801e-7abd-4634-b3bc-8777342d124e",
        contentType: '["lighting/chandelier", "lighting/pendant light"]'
    }],
t.ceilingLightCategories = [{

        name: "吸顶灯",
        categoryId: "2374eec6-a564-4f13-ba49-df54fe5b01f5",
        contentType: '["lighting/ceiling light"]'
    }],
t.spotlightCategories = [{

        name: "筒灯",
        categoryId: "86ac041a-26e3-4843-bc21-26d91b13c6a3",
        contentType: '["lighting/downlight"]'
    },
{

    name: "射灯",
    categoryId: "62bc9ca0-497d-4c5e-b274-74a60fe7c9c8",
    contentType: '["lighting/single spotlight - ceiling-attached"]'
},
{

    name: "轨道灯",
    categoryId: "6260c70b-3149-4830-8626-7ae97706faf5",
    contentType: '["lighting/track-mounted spotlight- ceiling-attached"]'
},
{

    name: "射灯",
    categoryId: "9fd96fd1-fd18-4403-8759-a889199799a3",
    contentType: '["lighting/single spotlight - ceiling-attached"]'
}],
t.applianceCategories = [{

        name: "家电",
        categoryId: "9d22e970-f933-4e19-b0c6-fa8eef30d8cf",
        contentType: ""
    },
{

    name: "大家电",
    categoryId: "40b9ed72-2a8d-421c-a5ca-5af81d4eb0a6",
    contentType: ""
},
{

    name: "空调室外机",
    categoryId: "6e50889a-bad8-4203-b933-695a70aa1817",
    contentType: '["appliance/Outdoor unit"]'
},
{

    name: "挂式空调",
    categoryId: "f65156b3-9fd1-4e60-8059-096d909a7644",
    contentType: '["electronics/air-conditioner - wall-attached"]'
},
{

    name: "散热器",
    categoryId: "503d1569-5a87-4356-9672-0d0108ceec9f",
    contentType: '["appliance/radiator"]'
},
{

    name: "壁挂式电视",
    categoryId: "438a813a-502e-4376-893d-eac6523e1ca7",
    contentType: '["electronics/TV - wall-attached"]'
},
{

    name: "洗衣机",
    categoryId: "f8e77f0a-068d-457f-9783-121ebb3ec821",
    contentType: '["appliance/washer"]'
},
{

    name: "冰箱",
    categoryId: "09393e8c-9016-4436-b2b9-ead147fe555a",
    contentType: '["appliance/refrigerator"]'
},
{

    name: "立式空调",
    categoryId: "f55db167-c365-4d00-8b0a-7e0ba65c20f2",
    contentType: '["electronics/air-conditioner - floor-based"]'
},
{

    name: "吊顶电器",
    categoryId: "cf5bce06-2d92-4f32-9cc8-db70137a227e",
    contentType: ""
},
{

    name: "其他",
    categoryId: "7cee7363-8397-407a-97e3-3748846c34c0",
    contentType: '["appliance/appliance - ceiling-attached", "appliance/appliance - floor-based", "electronics/computer", "appliance/others", "appliance/appliance - on top of others"]'
},
{

    name: "台式电视",
    categoryId: "c3043153-47e2-4aaa-b046-0eb60860a463",
    contentType: '["electronics/TV - on top of others"]'
},
{

    name: "洗烘套装",
    categoryId: "6a28cc17-3074-47aa-9f23-d93e377bd524",
    contentType: '["appliance/Integrated-washing-and-drying"]'
},
{

    name: "烘干机",
    categoryId: "fe122e1e-0a30-4714-bdf4-3f7574db2490",
    contentType: '["appliance/dryer"]'
},
{

    name: "数码影像",
    categoryId: "da11155f-333d-4f62-96da-a01d67c4afbc",
    contentType: ""
},
{

    name: "音响",
    categoryId: "2affb8af-fe5b-4e38-81e4-e5765c80c97b",
    contentType: '["appliance/appliance - floor-based"]'
},
{

    name: "投影仪",
    categoryId: "6d91b80a-ceec-4b9a-b947-c5c73b457a6c",
    contentType: '["accessory/accessory - wall-attached", "accessory/accessory - on top of others", "accessory/accessory - ceiling-attached"]'
},
{

    name: "电脑",
    categoryId: "506f8b56-81a8-4017-9982-2c597c3bff8a",
    contentType: '["electronics/computer"]'
},
{

    name: "厨卫电器",
    categoryId: "07216d28-5f49-410e-9518-3c16b813beb5",
    contentType: ""
},
{

    name: "侧吸抽油烟机",
    categoryId: "b6b21261-de9d-416d-ba86-b2a2aa550253",
    contentType: '["appliance/ventilation - wall-attached"]'
},
{

    name: "顶吸抽油烟机",
    categoryId: "3ab51d4f-751d-41a6-b8f6-41d6ee80905d",
    contentType: '["appliance/ventilation - ceiling-attached"]'
},
{

    name: "热水器",
    categoryId: "616665ad-2f32-4126-af92-e103b93f20bd",
    contentType: ""
},
{

    name: "电热水器",
    categoryId: "1cfa8cb2-25fe-4087-8eb1-ffa41537db5f",
    contentType: '["appliance/water heater - gas", "appliance/water heater - electrical"]'
},
{

    name: "燃气热水器",
    categoryId: "cf2ea300-62b9-43a9-9d80-715053d8a2da",
    contentType: '["appliance/water heater - gas"]'
},
{

    name: "洗碗机",
    categoryId: "7c5bb49e-5138-4961-8052-a40c05e0f128",
    contentType: '["appliance/appliance - floor-based"]'
},
{

    name: "消毒碗柜",
    categoryId: "edf508ee-39b5-4102-8d1d-e76557145734",
    contentType: '["appliance/appliance - floor-based"]'
},
{

    name: "厨卫小家电",
    categoryId: "f494b1b7-2cae-4343-a406-fc9c98e5671b",
    contentType: ""
},
{

    name: "榨汁机",
    categoryId: "fe15a7e6-bd09-481b-a6c8-4884526708d2",
    contentType: '["appliance/appliance - on top of others"]'
},
{

    name: "咖啡机",
    categoryId: "8b0e928a-e79e-45c6-89bf-68b11e572965",
    contentType: '["accessory/accessory - on top of others"]'
},
{

    name: "电饭煲",
    categoryId: "eaf71a21-1e75-4c83-ac45-f678399b7fb7",
    contentType: '["appliance/appliance - on top of others"]'
},
{

    name: "厨宝",
    categoryId: "cc465253-904c-4e01-a052-a1bf1692a420",
    contentType: '["appliance/appliance - wall-attached"]'
},
{

    name: "蒸箱",
    categoryId: "2b0a4f07-e014-4266-965c-0936bbad7e84",
    contentType: '["appliance/appliance - on top of others"]'
},
{

    name: "烤箱",
    categoryId: "c3cbfbd5-0b11-4bb3-86cd-00cc28790666",
    contentType: '["appliance/appliance - on top of others"]'
},
{

    name: "电磁炉",
    categoryId: "d91bcc59-bfd2-4406-b042-1c9eeb0b3ff1",
    contentType: '["appliance/appliance - on top of others"]'
},
{

    name: "微波炉",
    categoryId: "8cb72911-6a43-4dc2-ad44-a2e6a2838f67",
    contentType: '["appliance/appliance - on top of others"]'
},
{

    name: "饮水机",
    categoryId: "14c2c236-18a1-4b0b-9777-e0a3db5cb7c4",
    contentType: '["appliance/appliance - floor-based"]'
},
{

    name: "净水器",
    categoryId: "1522cd61-1747-41d6-b733-d438fc1ceba0",
    contentType: '["appliance/appliance - wall-attached"]'
},
{

    name: "灶具",
    categoryId: "b5701850-888c-4724-b57d-65132db34495",
    contentType: ""
},
{

    name: "灶台",
    categoryId: "d7aaed16-5eb1-4968-8bd5-fdb773ca7be3",
    contentType: '["appliance/range & cooktop"]'
},
{

    name: "集成灶",
    categoryId: "fd37ddcd-c804-4387-9ac3-e02dcc32cb8f",
    contentType: '["appliance/range & cooktop"]'
},
{

    name: "水电煤",
    categoryId: "beda3f61-3dba-4a10-805a-e9b1c0e0bae8",
    contentType: '["appliance/room heater", "appliance/bathroom heater", "appliance/water heater - gas", "appliance/water heater - electrical", "appliance/bathroom heater with light"]'
},
{

    name: "下水管",
    categoryId: "19cce604-934e-4121-b99d-5be701b06313",
    contentType: "[]"
},
{

    name: "马桶地排",
    categoryId: "d0665f65-a676-4b8c-99d5-3e66db804295",
    contentType: '["build element/new toilet hole"]'
},
{

    name: "马桶墙排",
    categoryId: "70ca67c0-d8f4-4bfa-a2b0-4bd9ae93d1e2",
    contentType: '["build element/Toilet wall row"]'
},
{

    name: "台盆地排",
    categoryId: "e38f7d7f-26ab-4e73-8339-a8be68b1c936",
    contentType: '["build element/Platform drainage"]'
},
{

    name: "台盆墙排",
    categoryId: "11d72732-8a45-4c63-910e-486cbf3a2d2c",
    contentType: '["build element/Basin wall row"]'
},
{

    name: "冷水总阀",
    categoryId: "ac7652a8-4b30-4a91-a604-2ee5b2832a07",
    contentType: '["water/cold water valve"]'
},
{

    name: "入户水源",
    categoryId: "6992cee8-717b-440e-ba96-77d6b62bc91b",
    contentType: '["water/water supply"]'
},
{

    name: "冷热水",
    categoryId: "6310a852-38bf-4803-ba32-ef92c8978902",
    contentType: '["water/water supply (unusual)", "water/cold hot water", "water/cold water", "meter/water meter", "water/hot water"]'
},
{

    name: "下水管",
    categoryId: "d8811aaf-971f-4056-94a5-ff5bc71d3614",
    contentType: '["water/water supply (unusual)", "water/cold hot water", "water/cold water", "build element/toilet hole", "obstacle/flue - square", "water/hot water"]'
},
{

    name: "水电煤气表",
    categoryId: "16116152-eddf-4e8d-bec3-4fe1762725a8",
    contentType: '["meter/gas meter"]'
},
{

    name: "地漏",
    categoryId: "d2df288d-070c-4f0b-a777-2fe47707b355",
    contentType: '["build element/floor drain"]'
},
{

    name: "取暖电器",
    categoryId: "365716e6-3bb6-4bf3-8751-30c31de886d6",
    contentType: '["appliance/room heater"]'
},
{

    name: "冷水口",
    categoryId: "99ec7220-4406-4c47-a0db-e1e8dbda54fc",
    contentType: '["water/cold water"]'
},
{

    name: "热水口",
    categoryId: "ef4efa9e-6551-4bb4-b0a5-cf46fd53260f",
    contentType: '["water/hot water"]'
},
{

    name: "给水口",
    categoryId: "6f13405f-5257-4286-a478-89877ddb7929",
    contentType: '["water/water supply"]'
},
{

    name: "吊顶电器",
    categoryId: "bc007db1-f2fc-4a4f-aeea-73fe6b8e36f3",
    contentType: ""
},
{

    name: "浴霸",
    categoryId: "22d31eec-e776-4a1e-b26c-14e18c0aa18b",
    contentType: '["appliance/appliance - ceiling-attached", "appliance/appliance - wall-attached"]'
},
{

    name: "换气/风暖",
    categoryId: "2a3a3345-9549-4f48-8f02-50dbaff59901",
    contentType: '["appliance/appliance - ceiling-attached"]'
},
{

    name: "生活电器",
    categoryId: "359703ee-3292-4cb6-954d-7a1748cc408f",
    contentType: ""
},
{

    name: "吸尘器",
    categoryId: "55e2a159-72b7-4fd3-a88f-c8c163585db9",
    contentType: '["appliance/appliance - floor-based"]'
},
{

    name: "空气净化器",
    categoryId: "733a3ce6-0d9e-4ae5-8c2a-a960154d52c9",
    contentType: '["appliance/appliance - floor-based"]'
},
{

    name: "吹风机",
    categoryId: "6b2a4c91-3153-4dc7-bc20-aba4a5297132",
    contentType: '["300 - on top of others"]'
},
{

    name: "按摩仪",
    categoryId: "06d63791-80a3-42c3-905d-004206a4f0a4",
    contentType: '["300 - on top of others"]'
},
{

    name: "强电箱",
    categoryId: "395b6e66-f88a-4361-95e1-2c57b8e9b2ac",
    contentType: '["electric/distribution box"]'
},
{

    name: "插座",
    categoryId: "901f9564-e890-4f19-8824-986bb7cd10c5",
    contentType: ""
},
{

    name: "错位五孔插座",
    categoryId: "62ef5a48-a0ab-4fe4-bca0-1af20cf97faa",
    contentType: '["electric/socket strong-staggered-five-hole socket"]'
},
{

    name: "三孔插座",
    categoryId: "a15bff53-8250-4824-98f0-398faf7ef76c",
    contentType: '["electric/socket strong - three-hole socket"]'
},
{

    name: "四孔插座",
    categoryId: "50aa2b8c-b922-4365-a863-4208a39d7c6b",
    contentType: '["electric/socket strong-four-hole socket"]'
},
{

    name: "USB五孔插座",
    categoryId: "7618454a-1722-409b-be30-83df9b66d8c8",
    contentType: '["electric/socket strong-five-hole socket with USB"]'
},
{

    name: "七孔插座",
    categoryId: "b42cac9f-9136-4dbd-a425-a4447d593c31",
    contentType: '["electric/socket strong-seven-hole socket"]'
},
{

    name: "电脑插座",
    categoryId: "7f0c7fbf-cc19-4267-8712-e198c7ecb78b",
    contentType: '["electric/socket weak-network"]'
},
{

    name: "电视插座",
    categoryId: "d435d2e1-0534-443c-a422-70477dfcd255",
    contentType: '["electric/socket weak - tv cable"]'
},
{

    name: "电话插座",
    categoryId: "e7792aca-1e65-439c-8b58-6cdc7a323a78",
    contentType: '["electric/socket weak - telephone jack"]'
},
{

    name: "电话电脑插座",
    categoryId: "c03ef4f2-51b3-4af8-ba61-4e1f45ef3879",
    contentType: '["electric/socket weak - telephone jack+network"]'
},
{

    name: "一开三孔16A插座",
    categoryId: "8255995a-08e3-4cc1-9910-c4c5c13dfb47",
    contentType: '["electric/socket strong-16A-three-hole-socket (with switch )"]'
},
{

    name: "一开五孔插座",
    categoryId: "1395132f-a086-482a-8c04-15ea773fcd6e",
    contentType: '["electric/socket strong - five-hole socket (with switch )"]'
},
{

    name: "正五孔插座",
    categoryId: "32bc67ad-cd77-4b95-a31b-fcfa2b8037c5",
    contentType: '["electric/socket strong - five-hole socket"]'
},
{

    name: "电脑电视插座",
    categoryId: "338f6e5e-d843-42f5-a84b-79b4dcd71d7e",
    contentType: '["electric/socket weak - tv cable+network"]'
},
{

    name: "一开三孔插座",
    categoryId: "e525ab62-4204-4575-90fc-53c39987f019",
    contentType: '["electric/socket strong-three-hole-socket (with switch )"]'
},
{

    name: "三孔16A插座",
    categoryId: "70ca2232-f5ad-4daf-bbaa-d34f958e6857",
    contentType: '["electric/socket strong-16A- three-hole-socket"]'
},
{

    name: "16A五孔插座",
    categoryId: "d4db182d-7f4d-4138-b105-9fb3fb3e4c2b",
    contentType: '["electric/socket strong-16A- five-hole-socket"]'
},
{

    name: "防水盒",
    categoryId: "15438196-8a56-4229-948d-0d7b5bcd812e",
    contentType: '["electric/socket strong-waterproof-box"]'
},
{

    name: "双联电脑插座",
    categoryId: "174aaa46-25d6-4eaf-a583-99354c3bd753",
    contentType: '["electric/socket weak-two-network"]'
},
{

    name: "单联音响插座",
    categoryId: "ee0656ff-882a-4edd-9755-59104de3598c",
    contentType: '["electric/socket weak-audio"]'
},
{

    name: "双联音响插座",
    categoryId: "8ade0fb8-2a80-4827-8587-76e96cbe060b",
    contentType: '["electric/socket weak-two-audio"]'
},
{

    name: "电视电话插座",
    categoryId: "55194972-3f23-4f5e-ac44-3562511b85da",
    contentType: '["electric/socket weak-tv cable+telephone jack"]'
},
{

    name: "弱电箱",
    categoryId: "b0e2c06a-33e0-4a42-a0cb-f6a184881144",
    contentType: '["electric/weak box"]'
},
{

    name: "开关",
    categoryId: "768d910a-f2f3-4ae1-b5d8-eca465864a9d",
    contentType: ""
},
{

    name: "一开单控",
    categoryId: "8e5e4763-41cf-4845-b6b0-cbe5f67316f5",
    contentType: '["electric/switch - single switch"]'
},
{

    name: "一开多控",
    categoryId: "ab0d0cf0-cc12-411f-97ea-e0b5a809e4ed",
    contentType: '["electric/switch-TPSTswitch"]'
},
{

    name: "二开单控",
    categoryId: "19501255-dc89-4d48-b3c3-f083bff391cc",
    contentType: '["electric/switch - tandem switch"]'
},
{

    name: "二开双控",
    categoryId: "66a97c83-ffa4-47d2-a1b7-53f4dd347d3c",
    contentType: '["electric/switch-DPDTswitch"]'
},
{

    name: "二开多控",
    categoryId: "2574e5de-4840-4daa-9f4f-b51541d1f696",
    contentType: '["electric/switch-TPDTswitch"]'
},
{

    name: "三开单控",
    categoryId: "352c9b02-b288-4370-8163-209be1ff7813",
    contentType: '["electric/switch - triple switch"]'
},
{

    name: "三开双控",
    categoryId: "80d4231e-0bb5-4927-8bbb-1e6812df6168",
    contentType: '["electric/switch-DPTTswitch"]'
},
{

    name: "四开单控",
    categoryId: "f7632a35-936a-4528-9ed4-d9a117316ebe",
    contentType: '["electric/switch - quadruple switch"]'
},
{

    name: "四开双控",
    categoryId: "6e296318-5649-4299-8e29-b6b6ce1b9d47",
    contentType: '["electric/switch-DPQTswitch"]'
},
{

    name: "一开双控",
    categoryId: "320fc00d-4432-4f68-9acd-b901e10e87a0",
    contentType: '["electric/switch-DPSTswitch"]'
},
{

    name: "地插",
    categoryId: "28818f1b-2aff-429c-ad81-b38262339fbb",
    contentType: ""
},
{

    name: "三孔16A地插",
    categoryId: "8bdf4752-afb0-4194-bef0-5e9a13824d6c",
    contentType: '["electric/socket strong ground-16A-three-hole-socket"]'
},
{

    name: "五孔地插",
    categoryId: "70200c09-4aa1-4cc0-acaf-553ee5648dcd",
    contentType: '["electric/socket strong ground-five-hole-socket"]'
},
{

    name: "六孔地插",
    categoryId: "efebf56d-92b8-40a9-8027-a5545f8fdbc0",
    contentType: '["electric/socket strong ground-six-hole-socket"]'
},
{

    name: "七孔地插",
    categoryId: "0b278e8b-9aa9-4c61-8096-0b3831a7c786",
    contentType: '["electric/socket strong ground-seven-hole-socket"]'
},
{

    name: "八孔地插",
    categoryId: "c34f9c74-ebfa-447c-9578-31c3a7c82ff5",
    contentType: '["electric/socket strong ground-eight-hole-socket"]'
},
{

    name: "十孔地插",
    categoryId: "36cc70a8-5ff4-42e6-866c-0dd6c31e1e2a",
    contentType: '["electric/socket strong ground-ten-hole-socket"]'
},
{

    name: "单联电脑地插",
    categoryId: "f77b238e-01af-4343-ba72-00a1319c8c2a",
    contentType: '["electric/socket weak ground-network"]'
},
{

    name: "双联电脑地插",
    categoryId: "be11e043-8b5b-47ab-8efd-c398197625c1",
    contentType: '["electric/socket weak ground-two-network"]'
},
{

    name: "电视电脑地插",
    categoryId: "c7322f3f-797e-42fd-be92-2f9c164de4ac",
    contentType: '["electric/socket weak ground-tv cable+network"]'
},
{

    name: "电话电脑地插",
    categoryId: "fda59f1e-2465-494b-a0be-a414fd31ee6d",
    contentType: '["electric/socket weak ground-telephone jack+network"]'
},
{

    name: "电视电话地插",
    categoryId: "53920fc5-f5e3-4338-a07a-c0741b670bea",
    contentType: '["electric/socket weak ground-tv cable+telephone jack"]'
},
{

    name: "小家电",
    categoryId: "09faa135-3d93-417e-bfa2-da2f316ad95b",
    contentType: '["300 - on top of others"]'
}],
t.kitchenIslandCategories = [{

        name: "吧台/岛台",
        categoryId: "20cffbc8-c1b6-4bab-b279-cd07d0e1c493",
        contentType: '["table/table"]'
    }],
t.BALCONY_ROOM_TYPES = [a.HSCore.Model.RoomTypeEnum.Balcony,
    a.HSCore.Model.RoomTypeEnum.PorchBalcony,
    a.HSCore.Model.RoomTypeEnum.Terrace]
}

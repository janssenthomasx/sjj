/**
 * Module: ConstraintLayout
 * Original ID: 750226
 * Exports: ConstraintLayout, XRotation, YRotation, ZRotation, XScale, YScale, ZScale
 */

function(e, t, n) {

    "use strict";
    var o = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ConstraintLayout = void 0;
const r = n(635589),
a = n(206618),
i = n(493306),
s = n(795964),
c = n(891196),
l = n(288839),
d = n(225692),
u = n(305014),
h = n(200158),
f = n(420733),
g = n(180545),
p = n(540511),
y = n(223644),
m = n(187309),
b = n(815362),
v = n(224267),
T = n(501824),
_ = n(627432),
C = n(858965),
E = n(169522),
x = n(929129),
S = o(n(177384)),
I = n(489344),
P = n(50077),
w = n(437249);
class R {

    get signal() {

        return HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ConstraintLayout) ? .signal ? ? new r.HSCore.Util.Signal
    }
clearProposed() {

    for (const [e, t] of this.typeOfCompletion) "proposed"   == =  t  &&  e instanceof r.HSCore.Model.Content  &&  (r.HSCore.Util.Content.removeContent(e), this.typeOfCompletion.delete(e))
}
acceptProposed() {

    for (const [e, t] of this.typeOfCompletion) "proposed"   == =  t  &&  e instanceof r.HSCore.Model.Content  &&  (this.typeOfCompletion.set(e, "fixed"), e.dirtyPosition())
}
constructor(e) {

    this.signalHook = new r.HSCore.Util.SignalHook,
    this.typeOfCompletion = new Map,
    this._completionContext = {
    },
this.givenMetas = [],
this.mockData = {

    results: [{

            room_id: "eaccedc0-a00b-4af5-a89c-c476825e67a7_LivingDiningRoom_28850",
            room_type: "LivingDiningRoom",
            origin: "domestic",
            floor_distance: 1,
            doors_distance: 1,
            windows_distance: 1,
            id: "862640",
            created_at: "2024-05-11T04:56:39.719Z",
            layout_json_string: '{
                "floorDump":{
                    "tag":"Floor-28850", "bound":{
                        "left":-4.76388389496766, "top":-5.4775, "width":9.42, "height":3.86500000000001
                    }, "layerHeight":2.8, "roomType":"LivingDiningRoom", "worldRawPath2dDump":{
                    "outer":[{
                            "curve":{
                                "type":"ln2", "data":[[-4.76388389496766, -5.4775], [1, 0], [0, 9.41999999999999]]
                            }, "faceTags":["Face-10482"]
                    }, {
                    "curve":{
                        "type":"ln2", "data":[[4.65611610503234, -5.4775], [0, 1], [0, 3.86500000000001]]
                    }, "faceTags":["Face-5540"]
            }, {
            "curve":{
                "type":"ln2", "data":[[4.65611610503234, -1.61249999999999], [-1, 0], [0, 6.41999999999999]]
            }, "faceTags":["Face-3548", "Face-1586"]
    }, {
    "curve":{
        "type":"ln2", "data":[[-1.76388389496766, -1.61249999999999], [0, -1], [0, 0.545000000000011]]
    }, "faceTags":["Face-59493"]
}, {
"curve":{
    "type":"ln2", "data":[[-1.76388389496766, -2.1575], [-1, 0], [0, 3]]
}, "faceTags":["Face-1046"]
}, {
"curve":{
    "type":"ln2", "data":[[-4.76388389496766, -2.1575], [0, -1], [0, 3.32]]
}, "faceTags":["Face-938"]
}], "holes":[]
}}, "contentDumps":[{
"seekId":"5181f261-6e44-4a1d-a4f1-03dd7628a7e2", "categories":["81780f40-fa53-41c3-8579-65706f4ad50d"], "contentType":"sofa/ multi seat sofa", "tag":"Content-41490", "hostTag":"Face-10482", "entityId":"41490", "x":2.0756819219791, "y":-4.85249999470847, "z":0, "XScale":1.22638735378566, "YScale":0.915764333543349, "ZScale":1.0000330443786, "XLength":3.24542, "YLength":1.36498, "ZLength":0.90787, "XRotation":0, "YRotation":0, "ZRotation":-180
}, {
"seekId":"d7a7801d-b666-49b6-bb91-e553938b3105", "categories":["fda8e92c-9959-4eef-8b71-c1bce298b55b"], "contentType":"build element/background wall", "tag":"Content-42550", "hostTag":"Face-1586", "entityId":"42550", "x":2.11970610503235, "y":-1.88198200338646, "z":0.001, "XScale":1.05857115431166, "YScale":1.21983234660439, "ZScale":1.01919232307077, "XLength":4.79212, "YLength":0.441864, "ZLength":2.501, "XRotation":0, "YRotation":0, "ZRotation":0
}, {
"seekId":"ff9e3ded-9c70-4938-a8af-a38a22f2795f", "categories":["20b06d02-75d8-4d9d-807e-eb1eeb18826d"], "contentType":"300 - on top of others", "tag":"Content-44640", "hostTag":"Floor-28850", "entityId":"44640", "x":0.913789382373291, "y":-1.82658935261096, "z":0.153113064290427, "XScale":1, "YScale":1, "ZScale":1, "XLength":0.228722, "YLength":0.228722, "ZLength":0.12679, "XRotation":0, "YRotation":0, "ZRotation":0
}, {
"seekId":"a7995e93-2aeb-4bcb-b81d-d0ff52150299", "categories":["f118f5f8-38f9-49d0-87be-16c35e96bb6c"], "contentType":"300 - on top of others", "tag":"Content-44643", "hostTag":"Content-42550", "entityId":"44643", "x":1.59641324923957, "y":-1.83065732205791, "z":0.153113064290427, "XScale":1.17786185093923, "YScale":1.17786185093923, "ZScale":1.17786185093923, "XLength":0.168105, "YLength":0.16066, "ZLength":0.212249, "XRotation":0, "YRotation":0, "ZRotation":0
}, {
"seekId":"6abeab62-1cb6-4edf-a248-e11fcbb22f2a", "categories":["9161c9e8-49e8-48bd-9ee8-0c75dd267413"], "contentType":"table/dining table - square", "tag":"Content-99919", "entityId":"99919", "x":-3.07490787496766, "y":-3.27319403, "z":0, "XScale":0.803217, "YScale":0.86749, "ZScale":1, "XLength":1.86749, "YLength":0.922201, "ZLength":1.47999, "XRotation":0, "YRotation":0, "ZRotation":-180
}, {
"seekId":"cc23a6b6-a063-48d8-bb16-5d4e91f50655", "categories":["5ad47fd2-b143-4af2-9961-e88a57b4a337"], "contentType":"table/side table", "tag":"Content-100803", "entityId":"100803", "x":-0.185608192039989, "y":-5.109081, "z":0, "XScale":1, "YScale":1, "ZScale":1, "XLength":0.536838, "YLength":0.536838, "ZLength":0.53367, "XRotation":0, "YRotation":0, "ZRotation":0
}, {
"seekId":"cc23a6b6-a063-48d8-bb16-5d4e91f50655", "categories":["5ad47fd2-b143-4af2-9961-e88a57b4a337"], "contentType":"table/side table", "tag":"Content-100804", "hostTag":"Face-10482", "entityId":"100804", "x":4.34002304116618, "y":-5.20908100009104, "z":0, "XScale":1, "YScale":1, "ZScale":1, "XLength":0.536838, "YLength":0.536838, "ZLength":0.53367, "XRotation":0, "YRotation":0, "ZRotation":0
}, {
"seekId":"2558302c-70b9-4846-838f-ae08b003760a", "categories":["9eaee326-16c4-4244-87d5-38e7b57a4e38"], "contentType":"table/coffee table - round", "tag":"Content-100812", "hostTag":"Floor-28850", "entityId":"100812", "x":2.18095055786932, "y":-3.47785206838251, "z":0, "XScale":1, "YScale":1, "ZScale":1, "XLength":1.71488, "YLength":1.02654, "ZLength":0.80959, "XRotation":0, "YRotation":0, "ZRotation":0
}, {
"seekId":"72ece172-b88f-4dca-b5b6-7d263bc98877", "categories":["cabb5091-b54f-4fe9-b990-a7ac1b1b2803"], "contentType":"rug/rug", "tag":"Content-100813", "hostTag":"Floor-28850", "entityId":"100813", "x":2.09400362410668, "y":-4.02327681367041, "z":0, "XScale":2.49687890137328, "YScale":2.49687890137328, "ZScale":1.2, "XLength":1.477, "YLength":1.00125, "ZLength":0.01, "XRotation":0, "YRotation":0, "ZRotation":179.999478372513
}, {
"seekId":"f249c1b6-4a20-42e6-bcd0-4067123247fb", "categories":["85278e9e-3e38-4070-a0a3-6a798ae51b7a"], "contentType":"art/art - wall-attached", "tag":"Content-100816", "hostTag":"Floor-28850", "entityId":"100816", "x":2.04343038328469, "y":-5.45375134518611, "z":1.2, "XScale":0.898636095066712, "YScale":0.898636095066713, "ZScale":0.898636095066713, "XLength":2.44137, "YLength":0.0431259, "ZLength":0.890238, "XRotation":0, "YRotation":0, "ZRotation":-180
}, {
"seekId":"b84ae80e-9850-46d7-ae99-5f75a0067a81", "categories":["4b156306-6b43-443f-b16d-9a2c4cbc6797"], "contentType":"300 - on top of others", "tag":"Content-100819", "entityId":"100819", "x":-0.0798796244114303, "y":-5.0349233954721, "z":0.533635363784159, "XScale":1, "YScale":1, "ZScale":1, "XLength":0.144839, "YLength":0.126533, "ZLength":0.0951014, "XRotation":0, "YRotation":0, "ZRotation":0
}, {
"seekId":"8c3a27ff-7bbe-40e1-84ea-839ecf6a129c", "categories":["28bf7153-4059-4ff2-aeb0-5b4f35b7133a"], "contentType":"lighting/desk lamp", "tag":"Content-100820", "hostTag":"Content-100804", "entityId":"100820", "x":4.25213142801052, "y":-5.23363915194032, "z":0.533660614411388, "XScale":1, "YScale":1, "ZScale":1, "XLength":0.586406, "YLength":0.3, "ZLength":1.26796, "XRotation":0, "YRotation":0, "ZRotation":0
}, {
"seekId":"a38832e9-00c0-4495-a50f-75738795bdac", "categories":["7126c163-836c-4fcd-be09-e612a06a2649"], "contentType":"300 - on top of others", "tag":"Content-100822", "entityId":"100822", "x":-0.249900355059576, "y":-5.12947366379315, "z":0.533660444067033, "XScale":1, "YScale":1, "ZScale":1, "XLength":0.368073, "YLength":0.216018, "ZLength":0.577228, "XRotation":0, "YRotation":0, "ZRotation":0
}, {
"seekId":"760ea174-d936-494c-b679-ea1b7f904d60", "categories":["20b06d02-75d8-4d9d-807e-eb1eeb18826d"], "contentType":"300 - on top of others", "tag":"Content-100823", "hostTag":"Floor-28850", "entityId":"100823", "x":-2.74311106879205, "y":-3.28621727438361, "z":0.665446572278833, "XScale":1, "YScale":1, "ZScale":1, "XLength":0.204554, "YLength":0.219389, "ZLength":0.0808872, "XRotation":0, "YRotation":0, "ZRotation":0
}, {
"seekId":"199ac572-4e06-4aec-9365-bbeba452efc4", "categories":["85278e9e-3e38-4070-a0a3-6a798ae51b7a"], "contentType":"art/art - wall-attached", "tag":"Content-100830", "hostTag":"Floor-28850", "entityId":"100830", "x":-3.10935503953514, "y":-2.16897391320272, "z":1, "XScale":0.744107597958665, "YScale":0.744107597958665, "ZScale":0.744107597958665, "XLength":1.16997, "YLength":0.0308394, "ZLength":1.61267, "XRotation":0, "YRotation":0, "ZRotation":0
}, {
"seekId":"c032f4da-a7b2-4a4d-bd7a-62022bafcd19", "categories":["7126c163-836c-4fcd-be09-e612a06a2649"], "contentType":"300 - on top of others", "tag":"Content-104165", "hostTag":"Floor-28850", "entityId":"104165", "x":-0.689482398928268, "y":-5.21940899984706, "z":0, "XScale":1, "YScale":1, "ZScale":1, "XLength":0.523484, "YLength":0.516182, "ZLength":0.832701, "XRotation":0, "YRotation":0, "ZRotation":-180
}, {
"seekId":"cb5faabf-2186-45c4-99f0-c4ea8d7575cc", "categories":["cfd8d0f6-7470-4965-add9-0a15fe717fa4"], "contentType":"accessory/accessory - on top of others", "tag":"Content-111057", "hostTag":"Floor-28850", "entityId":"111057", "x":1.60380822315875, "y":-3.31209315417234, "z":0.390964386655092, "XScale":1, "YScale":1, "ZScale":1, "XLength":0.539437, "YLength":0.300039, "ZLength":0.589898, "XRotation":0, "YRotation":0, "ZRotation":0
}, {
"seekId":"d7f64bd1-d927-4052-8017-83becb9584c5", "categories":["f118f5f8-38f9-49d0-87be-16c35e96bb6c"], "contentType":"300 - on top of others", "tag":"Content-111058", "hostTag":"Floor-28850", "entityId":"111058", "x":2.25362558011204, "y":-3.52402068032573, "z":0.400576178336885, "XScale":0.92794959768501, "YScale":0.92794959768501, "ZScale":0.92794959768501, "XLength":0.215149, "YLength":0.291075, "ZLength":0.409505, "XRotation":0, "YRotation":0, "ZRotation":0
}, {
"seekId":"57f688ee-e10e-4d44-81a0-7e6c0ec66300", "categories":["30c7fefc-a32e-48e1-9458-dfab61595dc7"], "contentType":"chair/chair", "tag":"Content-114802", "hostTag":"Floor-28850", "entityId":"114802", "x":-2.74311106879205, "y":-3.8175, "z":0, "XScale":1, "YScale":1, "ZScale":1, "XLength":0.493817, "YLength":0.560344, "ZLength":0.833985, "XRotation":0, "YRotation":0, "ZRotation":-180
}, {
"seekId":"57f688ee-e10e-4d44-81a0-7e6c0ec66300", "categories":["30c7fefc-a32e-48e1-9458-dfab61595dc7"], "contentType":"chair/chair", "tag":"Content-114803", "hostTag":"Floor-28850", "entityId":"114803", "x":-2.03401737496766, "y":-3.28621727438361, "z":0, "XScale":1, "YScale":1, "ZScale":1, "XLength":0.493817, "YLength":0.560344, "ZLength":0.833985, "XRotation":0, "YRotation":0, "ZRotation":-270
}, {
"seekId":"57f688ee-e10e-4d44-81a0-7e6c0ec66300", "categories":["30c7fefc-a32e-48e1-9458-dfab61595dc7"], "contentType":"chair/chair", "tag":"Content-114804", "hostTag":"Floor-28850", "entityId":"114804", "x":-2.74311106879205, "y":-2.6463905, "z":0, "XScale":1, "YScale":1, "ZScale":1, "XLength":0.493817, "YLength":0.560344, "ZLength":0.833985, "XRotation":0, "YRotation":0, "ZRotation":0
}, {
"seekId":"57f688ee-e10e-4d44-81a0-7e6c0ec66300", "categories":["30c7fefc-a32e-48e1-9458-dfab61595dc7"], "contentType":"chair/chair", "tag":"Content-114805", "hostTag":"Floor-28850", "entityId":"114805", "x":-3.44825139496766, "y":-2.6463905, "z":0, "XScale":1, "YScale":1, "ZScale":1, "XLength":0.493817, "YLength":0.560344, "ZLength":0.833985, "XRotation":0, "YRotation":0, "ZRotation":0
}, {
"seekId":"57f688ee-e10e-4d44-81a0-7e6c0ec66300", "categories":["30c7fefc-a32e-48e1-9458-dfab61595dc7"], "contentType":"chair/chair", "tag":"Content-114806", "hostTag":"Floor-28850", "entityId":"114806", "x":-3.44825139496766, "y":-3.8175, "z":0, "XScale":1, "YScale":1, "ZScale":1, "XLength":0.493817, "YLength":0.560344, "ZLength":0.833985, "XRotation":0, "YRotation":0, "ZRotation":-180
}, {
"seekId":"57f688ee-e10e-4d44-81a0-7e6c0ec66300", "categories":["30c7fefc-a32e-48e1-9458-dfab61595dc7"], "contentType":"chair/chair", "tag":"Content-114807", "hostTag":"Floor-28850", "entityId":"114807", "x":-4.05399339496766, "y":-3.28621727438361, "z":0, "XScale":1, "YScale":1, "ZScale":1, "XLength":0.493817, "YLength":0.560344, "ZLength":0.833985, "XRotation":0, "YRotation":0, "ZRotation":-89.9999999999999
}]
}',
image: {

    src: "https://jr-alpha-cms-assets.oss-cn-beijing.aliyuncs.com/LayoutThumbnails/eaccedc0-a00b-4af5-a89c-c476825e67a7_LivingDiningRoom_28850.png",
    desc: "eaccedc0-a00b-4af5-a89c-c476825e67a7_LivingDiningRoom_28850"
}
}]
},
this._replaceContentMap = new Map,
this.idToContentObjectMap = new Map,
this.contentToContentObjectMap = new Map,
this.contentIdToEntityObjectMap = new Map,
this._selectedLayoutIndex = 0,
this.prevSearchCategoryIds = [],
this.handleConstraintLayoutSignal = async e => {

    const {

        action: t,
        payload: n
    } = e.data;
switch (n.floor instanceof r.HSCore.Model.Floor  &&  (this.targetFloor = n.floor), t) {

    case "input_add_content":
    {

        const {

            content: e,
            floor: t
        } = n;
    let o = e.metadata.categories[0] ? ? "invalid-category-id";
    const r = await this.search(t, {

        categoryIds: [o],
        strictMode: !0,
        completeLayout: !0,
        mode: "completion",
        roomTypes: (0, y.getFloorRoomTypes)(t)
    }, "completion");
this.signal.dispatch({

    action: "output_search_results",
    payload: {

        floor: this.targetFloor,
        results: r,
        constraintLayout: this
    }
}),
this.shouldContainedContent = e;
const a = [0,
    1];
let i = this.selectedLayoutIndex;
for (let e = 0; e < a.length; e++) this.selectedLayoutIndex = a[e],
await this.constraint("completion-one");
this.selectedLayoutIndex = i;
break
}
case "input_selected_layout_index":
const {

    selectedLayoutIndex: e
} = n;
this.selectedLayoutIndex = e;
break;
case "input_search_args":
{

    const {

        args: e
    } = n,
t = await this.search(...e);
this.signal.dispatch({

    action: "output_search_results",
    payload: {

        floor: this.targetFloor,
        results: t,
        constraintLayout: this
    }
});
break
}
case "input_apply_args":
{

    const {

        args: e
    } = n;
await this.apply(...e);
break
}
case "input_accept_content":
this.categoryManager.occupy(),
await this.apply(void 0, "next-step");
break;
case "input_remove_content":
{

    const {

        content: e
    } = n;
this.categoryManager.release(e.metadata.categories),
await this.apply(void 0, "current-step");
break
}
case "input_refresh_position":
await this.apply(void 0, "current-step");
break;
case "input_accept_proposed":
case "input_next_category":
await this.apply(void 0, "next-step");
break;
case "input_prev_category":
await this.apply(void 0, "prev-step");
break;
case "input_next_position":
await this.apply(void 0, "next-position");
break;
case "input_prev_position":
await this.apply(void 0, "prev-position");
break;
case "input_apply_rooms":
{

    const {

        rooms: e
    } = n,
t = this.targetFloor;
if (e.length)
for (let t = 0; t < this.layoutJSONs.length; t++) this.targetFloor = e[t],
await this.apply(t, "full");
this.targetFloor = t;
break
}
case "input_complete_room":
{

    const {

        floor: e
    } = n;
await this.search(e);
let t = this.selectedLayoutIndex;
this.selectedLayoutIndex = 0,
await this.apply(void 0, "completion-all"),
this.selectedLayoutIndex = t;
break
}
case "input_replace_products":
await this.apply(this.selectedLayoutIndex, "replace-products");
break;
case "input_clip_floor_path":
{

    const {

        floor: e
    } = n,
t = {

    contentsConcaveHullPolygonWKT: !1,
    floorPolygonWKT: !0,
    contentBoxesMultiPolygonWKT: !1,
    openings: !0,
    contents: !0
},
o = new h.RoomExtractor(e, t, "none").extractRoomBySkeleton()[0].cutPolygons;
this.signal.dispatch({

    action: "output_update_floor_paths",
    payload: {

        floor: e,
        paths: o
    }
});
break
}
case "constraint_layout_input_apply_rooms":
{

    const e = n.filter((({

        floor: e
    }) => y.supportedRoomTypes.includes(e.roomType))).map((({

    floor: e
}) => (async () => {

const t = new R(e),
n = {

    preciseOpenings: !0,
    roomTypes: (0, y.getFloorRoomTypes)(e),
    strictMode: !0,
    completeLayout: !1
};
await t.search(e, n), await t.apply(0, "full")
})()));
Promise.all(e).then((() => {

    S.default.log("布局成功"), this.signal.dispatch({

        action: "constraint_layout_output_on_success",
        payload: {

            message: "布局成功"
        }
})
})).catch((e => {

S.default.error("布局失败", e), this.signal.dispatch({

    action: "constraint_layout_output_on_error",
    payload: {

        message: e.toString()
    }
})
}))
}
break;
case "log_group_data":
{

    const {

        floor: e
    } = n;
v.GroupUtil.groupByFloorAndContents(e);
break
}
case "replace_group_data":
{

    const {

        floor: e
    } = n;
this.applyInspiration(e, v.GroupUtil.getInspirationMockData(e.roomType));
break
}
}
},
e  &&  (this.targetFloor = e),
this.layoutJSONs = this.mockData.results.map((e => JSON.parse(e.layout_json_string))),
this._completionContext.images = this.mockData.results.map((e => e.image)),
this.searchResults = this.mockData.results
}
async apply(e, t = "completion") {

    if (this.layoutJSONs  ||  await this.search(this.targetFloor), this.selectedLayoutIndex = (e ? ? this.selectedLayoutIndex ? ? 0) % this.layoutJSONs.length, "full"   == =  t) {

        const e = this._getFixedContents();
        for (const t of e) {
        }
}
return await this.constraint(t)
}
_recordConstraintGroupMap(e, t) {

    const n = new Map;
    return e.forEach(((e, o) => {

        if (e instanceof d.ContentGroupConstraintObject) {

            const r = t[o];
            r  &&  (n.set(e.id, r.id), e.children.slice(1).forEach(((e, t) => {

                r.children[t]  &&  n.set(e.id, r.children[t].id)
            })))
    }
})),
n
}
_getGroupInfoFromRecord(e, t, n) {

    const o = e.get(t.id),
    r = n.find((e => e.id   == =  o));
    if (!(t instanceof d.ContentGroupConstraintObject)) return {

        ...r
    };
const a = [];
return t.children.slice(1).forEach((t => {

    const n = e.get(t.id),
    o = r.children.find((e => e.id   == =  n));
    o  &&  a.push(o)
})),
{

    ...r,
    children: a
}
}
async applyInspiration(e, t, n, o = !0) {

    if (!t  ||  0   == =  t.dumps.length) return void S.default.log("dont have inspiration data!");
    S.default.log(`---------------${
        e.roomType
    }---------------`),
this.targetFloor = e,
this.contentToContentObjectMap = new Map,
this.contentIdToEntityObjectMap = new Map;
let {

    floorDump: r,
    contentDumps: s
} = this.extractContentDumpsFromFloor(this.targetFloor);
if (void 0  ! ==   n) {

    const e = this.layoutJSONs.at(n);
    if (!e) return void S.default.log("dont have layout data!");
    this.selectedLayoutIndex = n,
    r = e.floorDump,
    s = e.contentDumps
}
this.roomConstraintsDump = this.extractConstraintDumpFromContentDumps(r, s),
this.roomConstraints = this.loadConstraintInfoFromDump(this.roomConstraintsDump);
const c = y.RoomTypeUtil.livingrooms.includes(e.roomType);
let u = t.dumps,
h = t.groupInfos;
if (c  &&  t.layoutDump) {

    const e = new P.GroupAnalyzer(t.layoutDump.floorDump, t.layoutDump.contentDumps, w.GroupRuleCreator.createForLivingRoom(r)).execute();
    u = e.dumps,
    h = e.extractInfos
}
const f = u.map((e => d.ContentConstraintObjectFactory.fromContentDump(e)));
x.EntityTypeChecker.correctCos(this.roomConstraints.contentObjects),
x.EntityTypeChecker.correctCos(f),
S.default.log("约束 group type", this.roomConstraints.contentObjects.map((e => `${
    e.groupType
}&${
e.contentType.getTypeString()
}`))),
S.default.log("suda group dumps type => ", u.map((e => `${
    e.groupType
}&${
e.contentType
}`)));
const g = e => e.map((e => e.children ? {

    groupType: e.groupType,
    categories: e.children.map((e => e.categories)),
    contentType: e.children.map((e => e.contentType.getTypeString ? e.contentType.getTypeString() : e.contentType)),
    seekIds: e.children.map((e => e.seekId  ||  (e.targetContent  ||  e.content) ? .seekId))
} : {

categories: [e.categories],
contentType: [e.contentType.getTypeString ? e.contentType.getTypeString() : e.contentType],
seekIds: [e.seekId  ||  (e.targetContent  ||  e.content) ? .seekId]
})),
p = {

    layout: g(this.roomConstraints.contentObjects),
    suda: g(u)
},
m = await this._addContentsToTargetFloor(f),
_ = v.GroupUtil.getGroupInfosByAddedContents(h, m).map((e => ({

    candidate: e,
    used: 0
})));
f.forEach((e => {

    const t = e.setTargetContent(_);
    S.default.log("setTargetSuccessed", t, e.groupType), this.contentToContentObjectMap.set(e.targetContent, e), this.idToContentObjectMap.set(e.id, e)
}));
const C = this._recordConstraintGroupMap(this.roomConstraints.contentObjects, this.roomConstraints.groupInfos),
E = this._recordConstraintGroupMap(f, h),
I = f.filter((e => !!e.targetContent)).map((e => ({

    co: e,
    isUsed: !1
}))),
R = f.reduce(((e, t) => e.concat(t instanceof d.ContentGroupConstraintObject ? t.children.map((e => e.targetContent  ||  e.content)) : [t.targetContent  ||  t.content])), []),
M = new Map,
L = new Map,
D = (new Map, []),
O = [],
A = v.GroupUtil.getRefOuterCurves(r, this.floorOuterForSolve),
B = (e, t, n, o) => {

    S.default.log("check used", t.groupType),
    e.isUsed = !0,
    O.push(n),
    M.set(t.id, e.co.id),
    L.set(e.co.id, t.id),
    v.GroupUtil.addInfoToCoFromRef(e.co, t, A)
},
F = new Map;
this.roomConstraints.contentObjects.forEach((e => {

    v.GroupUtil.fixSpecialGroupType(e), F.set(e.id, e instanceof d.ContentGroupConstraintObject ? v.GroupUtil.getSizeByCoAndGroupInfo(e, this._getGroupInfoFromRecord(C, e, this.roomConstraints.groupInfos)).size : new b.Vector2(e.box3.getSize()))
})),
I.forEach((e => {

    v.GroupUtil.fixSpecialGroupType(e.co), F.set(e.co.id, e.co instanceof d.ContentGroupConstraintObject ? v.GroupUtil.getSizeByCoAndGroupInfo(e.co, this._getGroupInfoFromRecord(E, e.co, h)).size : new b.Vector2(e.co.box3.getSize()))
}));
const k = y.RoomTypeUtil.bedrooms.includes(e.roomType),
N = y.RoomTypeUtil.bathrooms.includes(e.roomType);
this.roomConstraints.contentObjects.forEach(((e, t) => {

    const n = k  &&  e instanceof d.ContentGroupConstraintObject  &&  e.groupType   == =  l.RegionType.Rug,
    o = e instanceof d.ContentGroupConstraintObject  &&  e.groupType.startsWith(l.BaseRegionType.Curtain),
    r = e instanceof d.ContentGroupConstraintObject  &&  e.groupType   == =  l.RegionType.CeilingAttachedLight;
    if (!(O.includes(t)  ||  n  ||  o  ||  r)) {

        const n = F.get(e.id),
        o = I.filter((t => !t.isUsed  &&  e.isSimilar(t.co)  &&  v.GroupUtil.additionalSimilarityCheck(e, t.co, n, F.get(t.co.id))));
        if (1   == =  o.length) B(o[0], e, t);
        else if (o.length > 1) {

            const r = o.map((e => {

                const t = F.get(e.co.id);
                return {

                    info: e,
                    dis: Math.abs(n.x - t.x) + Math.abs(n.y - t.y)
                }
        })).sort(((e, t) => e.dis - t.dis))[0].info;
    B(r, e, t)
}
}
}));
const G = I.filter((e => !e.isUsed  &&  e.co instanceof d.ContentGroupConstraintObject  &&  e.co.groupType   == =  l.RegionType.Rug)),
U = I.filter((e => !e.isUsed  &&  e.co instanceof d.ContentGroupConstraintObject  &&  e.co.groupType.startsWith(l.BaseRegionType.Curtain)));
S.default.log("递补匹配-大类"),
this.roomConstraints.contentObjects.forEach(((e, t) => {

    if (!O.includes(t)) {

        const n = I.filter((e => !e.isUsed));
        if (n.length > 0) {

            const o = x.ComplementTypeHelper.getComplement({

                co: e,
                size: F.get(e.id)
            }, n.map((e => ({

            co: e.co,
            size: F.get(e.co.id)
        })))),
    r = n.find((e => e.co   == =  o));
    r  &&  B(r, e, t)
}
}
}));
let z = I.filter((e => e.isUsed)).map((e => e.co));
if (this.searchResults.length) {

    let e = 0;
    const t = new URLSearchParams(window ? .location ? .search).get("CLSelectedLayoutIndex");
    t  &&  this.searchResults[parseInt(t)]  &&  (e = parseInt(t)),
    S.default.log("中间布局", `https://jr-alpha-cms-assets.oss-cn-beijing.aliyuncs.com/LayoutThumbnails/${
        this.searchResults[e].room_id
    }.png`)
}
if ("true"   == =  new URLSearchParams(window ? .location ? .search).get("CLUseMiddleLayout")) {

    S.default.log("使用中间布局");
    let t = 0;
    const n = new URLSearchParams(window ? .location ? .search).get("CLSelectedLayoutIndex");
    n  &&  this.searchResults[parseInt(n)]  &&  (t = parseInt(n));
    const r = await this.apply(t, "full");
    let a = r.targetCOs;
    const i = r.roomEntityObject,
    s = [];
    return a = a.filter((e => {

        const t = e instanceof d.ContentGroupConstraintObject  &&  e.groupType.startsWith(l.BaseRegionType.Curtain);
        return t  &&  s.push({

            co: e,
            isUsed: !0
        }), !t
})),
await v.GroupUtil.handleCurtain(a, s, e, o),
v.GroupUtil.handleCeilingAttached(a, e),
p.result = g(a),
{

    targetCOs: a,
    roomEntityObject: i,
    extraMessage: p
}
}
if (o  &&  N) {

    const t = new Map;
    z.forEach((e => {

        const n = L.get(e.id);
        t.set(e, this.roomConstraints.contentObjects.find((e => e.id   == =  n)))
    }));
const n = [{

        groupType: l.RegionType.Basin,
        isEssential: !0
    },
{

    groupType: l.RegionType.ShowerRegion,
    subTypeConfigs: x.ShowerRoomConfigs
},
{

    groupType: l.RegionType.ShowerRegion,
    subTypeConfigs: x.BathtubConfigs
},
{

    groupType: l.RegionType.Toilet
}],
r = v.GroupUtil.getReplaceInfoByOrderTypes(z, t, F, n);
if (r.useMiddleLayout) {

    S.default.log("使用中间布局");
    const t = await this.apply(0, "full");
    let n = t.targetCOs;
    const a = t.roomEntityObject,
    i = [];
    return n = n.filter((e => {

        const t = e instanceof d.ContentGroupConstraintObject  &&  e.groupType.startsWith(l.BaseRegionType.Curtain);
        return t  &&  i.push({

            co: e,
            isUsed: !0
        }), !t
})),
v.GroupUtil.tryReplaceTarget(n, r.replaceList, e),
v.GroupUtil.refreshTargetCOsOutline(n),
await v.GroupUtil.handleCurtain(n, i, e, o),
v.GroupUtil.handleCeilingAttached(n, e),
v.GroupUtil.fixCoToPresumptivePositionV2(n, e, void 0, void 0, this.floorOuterForSolve),
p.result = g(n),
{

    targetCOs: n,
    roomEntityObject: a,
    extraMessage: p
}
}
}
const V = z.reduce(((e, t) => e.concat(t instanceof d.ContentGroupConstraintObject ? t.children.map((e => e.targetContent.id)) : [t.targetContent.id])), []),
Y = [];
R.filter((e => !V.includes(e.id))).forEach((e => {

    e  &&  (Y.push(e.contentType.getTypeString()), D.push(e.seekId))
})),
S.default.log(`目标匹配——删除: ${
    0  == = Y.length?"无":Y.join(", ")
}`);
const j = a.RoomObject.fromFloorDump(d.FloorConstraintObject.dumpFromFloor(this.targetFloor));
j.isFixed = !0,
j.setFloorOuterCurves(this.floorOuterForSolve.map((e => e.clone())));
const X = a.EntityObject.fromContent(new T.FakeContent);
let H;
X.add(j),
v.GroupUtil.sortGroupCos(z),
z.forEach((e => {

    let t;
    if (e instanceof d.ContentGroupConstraintObject  &&  (e.groupType   == =  l.RegionType.Chair  ||  e.groupType   == =  l.RegionType.SofaSingle)) {

        e.children.filter((e => {

            const t = x.EntityTypeChecker.inferringTypeByCo(e);
            return [l.RegionType.TableDining, l.RegionType.TableDesk, l.RegionType.TableDresser, l.RegionType.TableBar, l.RegionType.TableUnknown, l.RegionType.Drinking, l.RegionType.BackgroundWall].includes(t)
        })).length > 0  &&  (t = H  ||  0)
}
const n = this.roomConstraints.contentObjects.find((t => t.id   == =  L.get(e.id)));
if (void 0   == =  t  &&  (t = v.GroupUtil.getRotationDeltaForTargetCo({

    co: n,
    groupInfo: this._getGroupInfoFromRecord(C, n, this.roomConstraints.groupInfos)
}, {

co: e,
groupInfo: this._getGroupInfoFromRecord(E, e, h)
}, this.roomConstraints.regionContentConstraints), void 0   == =  H  &&  (H = t)), !b.MathUtil.isNearlyEqual(t, 0)) {

const {

    x: n,
    y: o
} = e.targetContent;
e.targetContent.rotateAround({

    x: n,
    y: o
}, t), e instanceof d.ContentGroupConstraintObject  &&  e.children.slice(1).forEach((e => {

e.targetContent.rotateAround({

    x: n,
    y: o
}, t)
}))
}
let o; {

    const t = new b.Box3;
    let n = [];
    if (e instanceof d.ContentGroupConstraintObject) {

        if (e.groupType   == =  l.RegionType.Bed) {

            const t = L.get(e.id);
            t  &&  (o = this.roomConstraints.contentObjects.find((e => e.id   == =  t)))
        }
    const t = x.IgnoreBoxUtil.getNotIgnoreBoxMemberIdxs(e, o);
    e.children.forEach(((e, o) => {

        t.includes(o)  &&  n.push(e.targetContent)
    }))
} else n = [e.targetContent];
n.forEach((e => {

    e.refreshBoundInternal();
    const {

        width: n,
        height: o
    } = e.bound, r = e.bound.center();
t.union((new b.Box3).setFromCenterAndSize({

    x: r.x,
    y: r.y,
    z: e.ZSize / 2
}, {

x: n,
y: o,
z: e.ZSize
}))
})), e.box3 = t, e.position = new b.Vector3(t.getCenter().x, t.getCenter().y, t.getCenter().z - t.getSize().z / 2)
} {

const t = n.position.subtracted(e.position);
t.equals(b.Vector3.O())  ||  (e.box3.translate(t), e.translate(t))
}
const r = d.ContentConstraintObjectFactory.isContentGroupCo(e) ? a.GroupObject.fromGroupCo(e, void 0, o) : a.EntityObject.fromContent(e.targetContent);
r.isFixed = e.isFixed, X.add(r), this.contentIdToEntityObjectMap.set(e.id, r)
}));
const W = new i.Solver(X);
for (const e of z) this._addContentContentConstraints(e, [], W, M),
this._addContentToRegionConstraints(e, j, W, z, M);
await W.solve(),
v.GroupUtil.refreshTargetCOsOutline(z),
await v.GroupUtil.handleCurtain(z, U, e, o),
v.GroupUtil.handleCeilingAttached(z, e),
v.GroupUtil.fixCoToPresumptivePositionV2(z, e, ["Bedroom", "SecondBedroom", "MasterBedroom"].includes(e.roomType), u, this.floorOuterForSolve),
k  &&  v.GroupUtil.handleRugInBedroom(z, G, e);
const Z = [];
if (Z.length > 0) {

    const e = [];
    z.forEach((t => {

        if (t instanceof d.ContentGroupConstraintObject) t.children.forEach((t => {

            const n = t.targetContent  ||  t.content;
            Z.includes(n ? .id)  ||  e.push(t)
        }));
    else if (t instanceof d.ContentConstraintObject) {

        const n = t.targetContent  ||  t.content;
        Z.includes(n ? .id)  ||  e.push(t)
    }
})),
z = e
}
const K = z.reduce(((e, t) => e.concat(t instanceof d.ContentGroupConstraintObject ? t.children.map((e => e.targetContent  ||  e.content)) : [t.targetContent  ||  t.content])), []),
q = R.filter((e => !!e  &&  !K.includes(e)));
return S.default.log("unusedTargetContents", q),
p.result = g(z),
{

    targetCOs: z,
    roomEntityObject: j,
    extraMessage: p
}
}
_calcRemoveIdsAfterSolve(e, t, n) {

    const o = [],
    r = new b.Loop(this.targetFloor.worldRawPath2d.outer),
    a = [];
    e.forEach((e => {

        e instanceof d.ContentGroupConstraintObject  &&  e.children.forEach((e => {

            const t = e.targetContent  ||  e.content;
            if (t) {

                t.refreshBoundInternal();
                const e = new b.Loop(t.outline),
                n = b.MathAlg.PositionJudge.loopToLoop(r, e, .01);
                if (x.EntityTypeChecker.isRug(t.metadata ? .categories, t.contentType ? .getTypeString()))[b.MathAlg.LoopLoopPositonType.CONTAIN, b.MathAlg.LoopLoopPositonType.EQUAL].includes(n)  ||  (a.push(t.contentType.getTypeString()), o.push(t.id));
                else if ([b.MathAlg.LoopLoopPositonType.OUT].includes(n)) a.push(t.contentType.getTypeString()), o.push(t.id);
                else if ([b.MathAlg.LoopLoopPositonType.INTERSECT].includes(n)) {

                    const n = b.MathAlg.BoolOperate2d.polygonExIntersect([r], [e])[0] ? .getLoops()[0];
                    if (n  &&  n.isValid()) {

                        Math.abs(n.calcArea() / e.calcArea()) < .5  &&  (a.push(t.contentType.getTypeString()), o.push(t.id))
                    }
            }
    }
}))
})),
S.default.log(`目标floor范围外——删除: ${
    0  == = a.length?"无":a.join(", ")
}`);
const i = e.map((e => e instanceof d.ContentGroupConstraintObject ? e.children.map((e => e.targetContent  ||  e.content)) : [e.targetContent  ||  e.content]));
let s = [];
for (t.forEach((e => {

    if (e.groupType   == =  l.RegionType.UnClassified) {

        const t = e.targetContent  ||  e.content,
        n = new b.Loop(t.outline),
        o = {

            id: t.id,
            affected: []
        };
    s.push(o), i.forEach((e => {

        e.includes(t)  ||  "out"  ! ==   b.MathAlg.PositionJudge.loopToLoop(new b.Loop(e[0].outline), n)  &&  o.affected.push(e[0].id)
    }))
}
})); s.some((e => 0  ! ==   e.affected.length));) {

s.sort(((e, t) => t.affected.length - e.affected.length));
const e = s[0];
o.push(e.id),
s = s.slice(1).map((t => ({

    id: t.id,
    affected: t.affected.filter((t => t  ! ==   e.id))
})))
}
return o
}
_postGroupProcess(e, t) {

    if (this.targetFloor) {

        this.targetFloor.rawPath.outer.map((e => new b.Line2d(e.getStartPt(), e.getEndPt())));
        t.forEach((e => {

            e instanceof d.ContentGroupConstraintObject  &&  e.children.forEach((e => {
            }))
    }))
}
}
async postProcess(e, t, n) {

    await this._postProcess(e.map((e => e.content)), t, n, "apply-with-given-metas"),
    this._postGroupProcess(e, t)
}
async getMatchedFaceMaterials(e, t = !1) {

    const n = Array.from(new Set([...e.floor ? .productIds  ||  [], ...e.ceiling ? .productIds  ||  [], ...e.wallFaces.filter((e => e.matJson  &&  e.matJson.productIds)).map((e => e.matJson.productIds)).flat()])),
    o = await r.HSCatalog.Manager.instance().getProductsBySeekIds(n),
    a = [];
    return [...e.floor ? .generatedProducts  ||  [],
        ...e.ceiling ? .generatedProducts  ||  [],
        ...e.wallFaces.filter((e => e.matJson  &&  e.matJson.generatedProducts)).map((e => e.matJson.generatedProducts)).flat()].forEach((e => {

        e.id  &&  a.every((t => t.id  ! ==   e.id))  &&  a.push(e)
    })),
a.forEach((e => {

    const t = r.HSCatalog.Manager.instance().getProductBySeekIdSync(e.id, {

        data: e
    });
o[e.id] = t
})),
_.DecorationUtil.matchWallFaceMaterials(this.targetFloor, u.ContentUtils.getTargetContentsOnFloor(this.targetFloor), e, o, t)
}
getMatchedOpenings(e) {

    return _.DecorationUtil.getMatchedOpenings(this.targetFloor, e)
}
getMatchDoors(e) {

    return _.DecorationUtil.getMatchDoors(this.targetFloor, e)
}
getAllFloorOpenings() {

    return _.DecorationUtil.getAllOpenings(this.targetFloor)
}
async constraint(e, t) {

    this.contentToContentObjectMap = new Map,
    this.contentIdToEntityObjectMap = new Map;
    const n = t ? ? this._completionContext ? .fixedContents ? ? this._getFixedContents(),
    o = await this._getTargetContentObjects(n, e),
    r = a.RoomObject.fromFloorDump(d.FloorConstraintObject.dumpFromFloor(this.targetFloor));
    r.isFixed = !0,
    r.setFloorOuterCurves(this.floorOuterForSolve.map((e => e.clone())));
    const s = a.EntityObject.fromContent(new T.FakeContent);
    s.add(r),
    o.forEach((e => {

        const t = d.ContentConstraintObjectFactory.isContentGroupCo(e) ? a.GroupObject.fromGroupCo(e) : a.EntityObject.fromContent(e.targetContent);
        t.isFixed = e.isFixed, s.add(t), this.contentIdToEntityObjectMap.set(e.id, t)
    }));
const c = new i.Solver(s);
for (const e of o) this._addContentContentConstraints(e, n, c),
this._addContentToRegionConstraints(e, r, c, o);
return await c.solve(),
{

    targetCOs: o,
    roomEntityObject: r
}
}
extract(e) {

    this.srcFloor = e;
    const t = u.ContentUtils.getTargetContentsOnFloor(this.srcFloor),
    n = (new c.ConstraintsExtractor).execute(this.srcFloor, t),
    o = {

        ...n,
        contentObjects: n.contentObjects.map((e => e.dump())),
        regionObjects: n.regionObjects.map((e => e.dump()))
    };
return this.roomConstraintsDump = o,
o
}
extractConstraintDumpFromContentDumps(e, t) {

    const n = (new c.ConstraintsExtractor).executeByDumps(e, t);
    return {

        ...n,
        contentObjects: n.contentObjects.map((e => e.dump())),
        regionObjects: n.regionObjects.map((e => e.dump()))
    }
}
extractContentDumpsFromFloor(e) {

    const t = u.ContentUtils.getTargetContentsOnFloor(e),
    n = t.map((e => (0, a.contentToContentBoxDump)(e)));
    return {

        floorDump: d.FloorConstraintObject.dumpFromFloor(e),
        contentDumps: n,
        materials: new C.MaterialsExtractor(e, void 0, t).extract(),
        openings: new E.OpeningDumpsExtractor(e).extract()
    }
}
loadConstraintInfoFromDump(e) {

    const t = e.contentObjects.map((e => d.ContentConstraintObjectFactory.loadFromDump(e))),
    n = [d.RegionConstraintObject.fromContentObjects(t)];
    return {

        ...e,
        contentObjects: t,
        regionObjects: n
    }
}
_getFixedContents() {

    const e = [];
    return u.ContentUtils.getTargetContentsOnFloor(this.targetFloor).forEach((t => {

        "proposed"  ! ==   this.typeOfCompletion.get(t)  &&  e.push(t)
    })),
e
}
reselectLayoutIndex() {

    const e = [];
    for (let t = 0; t < this._layoutJSONs.length; t++) {

        const n = this.givenMetas.map((e => ({

            meta: e,
            used: 0,
            type: x.EntityTypeChecker.inferringType(e.categories, e.contentType.getTypeString())
        }))),
    o = e => {

        const t = e.categories,
        o = n.find((({

            used: n,
            type: o
        }) => 0   == =  n  &&  o  ! ==   l.RegionType.UnClassified  &&  o   == =  x.EntityTypeChecker.inferringType(t, e.contentType)));
    return o ? (o.used++, o.meta) : void 0
},
{

    contentDumps: r
} = this._layoutJSONs[t],
a = r.map((e => [e, o(e)])).filter((e => void 0  ! ==   e[1]));
e.push({

    matchedContentDumps: a,
    layoutIndex: t,
    layoutJSON: this._layoutJSONs[t]
})
}
const t = e[0];
if (void 0  ! ==   t) return t.matchedContentDumps
}
async _getTargetContentObjects(e, t) {

    let n = [],
    o = [],
    r = [];
    switch (t) {

        case "full":
        ({

            proposedCOs: o,
            fixedCOs: n
        } = await this._getProposedCoOfLayoutIndex(this.selectedLayoutIndex, [])),
    r = [...n,
        ...o];
    break;
    case "apply-with-given-metas":
    if (this.givenMetas ? .length) {

        const e = this.reselectLayoutIndex(),
        t = [];
        for (const [n, o] of e) {

            const {

                XLength: e,
                YLength: r,
                ZLength: a,
                XScale: i,
                YScale: s,
                ZScale: c
            } = n,
        l = {

            XScale: e * i / o.XLength,
            YScale: r * s / o.YLength,
            ZScale: a * c / o.ZLength
        };
    t.push({

        ...n,
        ...l,
        seekId: o.seekId,
        XLength: o.XLength,
        YLength: o.YLength,
        ZLength: o.ZLength
    })
}
this.layoutJSONs.at(this.selectedLayoutIndex).contentDumps = t
}({

proposedCOs: o,
fixedCOs: n
} = await this._getProposedCoOfLayoutIndex(this.selectedLayoutIndex, [])),
r = [...n,
    ...o];
break;
case "replace-products":
{

    for (const t of e);
    const {

        contentDumps: t
    } = this.layoutJSONs.at(this.selectedLayoutIndex);
S.default.log("before replace contents contentObject seekIds: ", t.map((e => e.seekId))),
this._replaceContentMap = await new m.ReplaceContent(t).execute();
for (const e of t) this._replaceContentMap.has(e.seekId)  &&  (e.seekId = this._replaceContentMap.get(e.seekId));
S.default.log("after replace contents contentObject seekIds: ", t.map((e => e.seekId))),
({

    proposedCOs: o,
    fixedCOs: n
} = await this._getProposedCoOfLayoutIndex(this.selectedLayoutIndex, [])),
r = [...n,
    ...o]
}
break;
case "completion-one":
({

    proposedCOs: o,
    fixedCOs: n
} = await this._getProposedCoOfLayoutIndex(this.selectedLayoutIndex, e, [this.shouldContainedContent.metadata.categories[0]])),
r = [...n,
    ...o];
break;
case "completion":
{

    const t = this.categoryManager.rest();
    ({

        proposedCOs: o,
        fixedCOs: n
    } = await this._getProposedCoOfLayoutIndex(this.selectedLayoutIndex, e, t)),
r = [...n,
    ...o]
}
break;
case "completion-all":
{

    const t = this._completionContext.categories;
    ({

        proposedCOs: o,
        fixedCOs: n
    } = await this._getProposedCoOfLayoutIndex(this.selectedLayoutIndex, e, t)),
r = [...n,
    ...o]
}
break;
case "current-step":
{

    const t = this.categoryManager.current();
    ({

        proposedCOs: o,
        fixedCOs: n
    } = await this._getProposedCoOfLayoutIndex(this.selectedLayoutIndex, e, t)),
r = [...n,
    ...o]
}
break;
case "next-step":
for (let t = 0; !o.length  &&  t < this.categoryManager.availableCategoryGroups.length; t++) {

    const t = this.categoryManager.next();
    if (({

        proposedCOs: o,
        fixedCOs: n
    } = await this._getProposedCoOfLayoutIndex(this.selectedLayoutIndex, e, t)), o.length) break
}
r = [...n,
    ...o];
break;
case "prev-step":
for (let t = 0; !o.length  &&  t < this.categoryManager.availableCategoryGroups.length; t++) {

    const t = this.categoryManager.prev();
    ({

        proposedCOs: o,
        fixedCOs: n
    } = await this._getProposedCoOfLayoutIndex(this.selectedLayoutIndex, e, t))
}
r = [...n,
    ...o];
break;
case "next-position":
{

    const t = this.categoryManager.current();
    for (let r = 0; !o.length  &&  r < this.layoutJSONs.length; r++) this.selectedLayoutIndex = (this.selectedLayoutIndex + 1) % this.layoutJSONs.length,
    ({

        proposedCOs: o,
        fixedCOs: n
    } = await this._getProposedCoOfLayoutIndex(this.selectedLayoutIndex, e, t));
r = [...n,
    ...o]
}
break;
case "prev-position":
{

    const t = this.categoryManager.current();
    for (let r = 0; !o.length  &&  r < this.layoutJSONs.length; r++) this.selectedLayoutIndex = (this.selectedLayoutIndex - 1) % this.layoutJSONs.length,
    ({

        proposedCOs: o,
        fixedCOs: n
    } = await this._getProposedCoOfLayoutIndex(this.selectedLayoutIndex, e, t));
r = [...n,
    ...o]
}
}
return this._completionContext.proposedCOs = o,
this._completionContext.fixedCOs = n,
r
}
_extractConstraints(e) {

    const {

        floorDump: t,
        contentDumps: n
    } = this.layoutJSONs.at(e);
this.roomConstraintsDump = this.extractConstraintDumpFromContentDumps(t, n),
this.roomConstraints = this.loadConstraintInfoFromDump(this.roomConstraintsDump)
}
get floorOuterForSolve() {

    return this.searchResults.at(this.selectedLayoutIndex).floorOuterForSolve
}
async _addContentsToTargetFloor(e) {

    const t = this.layoutJSONs.at(this.selectedLayoutIndex).floorDump.worldRawPath2dDump.outer.map((e => (new b.Line2d).load(e.curve))),
    n = new b.Loop(t).getCentroidPoint(),
    o = new b.Loop(this.floorOuterForSolve).getCentroidPoint().subtracted(n);
    return this.roomConstraints.contentObjects.forEach((e => e.translate(o))),
    await u.ContentUtils.addContentsToFloor(e  ||  this.roomConstraints.contentObjects)
}
async _getProposedCoOfLayoutIndex(e, t, n) {

    let o = [],
    a = [];
    this._extractConstraints(e);
    const i = await this._addContentsToTargetFloor();
    let s = [...t.map((e => ({

            content: e,
            tag: e.tag
        })))];
const c = new Set(t);
for (const e of i) {

    let t = Array.from(c).find((t => t.seekId   == =  e.content.seekId));
    if (void 0  ! ==   this.shouldContainedContent ? .metadata.categories[0]  &&  e.content.metadata.categories[0]   == =  this.shouldContainedContent ? .metadata.categories[0]) {

        const t = await u.ContentUtils.copyContent(this.shouldContainedContent);
        t.XRotation = e.content.XRotation,
        t.YRotation = e.content.YRotation,
        t.ZRotation = e.content.ZRotation,
        t.XScale = e.content.XScale,
        t.YScale = e.content.YScale,
        t.ZScale = e.content.ZScale
    } else t ? c.delete(t) : s.push(e)
}
const {

    floorDump: l,
    contentDumps: d
} = this.layoutJSONs.at(e),
h = v.GroupUtil.getGroupInfosByAddedContents(v.GroupUtil.grouping(l, d).extractInfos, s).map((e => ({

    candidate: e,
    used: 0
})));
this.roomConstraints.contentObjects.forEach((e => {

    e.setTargetContent(h), this.contentToContentObjectMap.set(e.targetContent, e), this.idToContentObjectMap.set(e.id, e)
}));
const f = this.roomConstraints.contentObjects.filter((e => !!e.targetContent)),
g = [];
return f.forEach((e => {

    if (e.targetContent) {

        if (t.includes(e.targetContent)) return e.isFixed = !0, void a.push(e);
        if (!n) return this.typeOfCompletion.set(e.targetContent, "proposed"), void o.push(e);
        if (e.targetContent.metadata.categories.some((e => n.includes(e)))) return this.typeOfCompletion.set(e.targetContent, "proposed"), void o.push(e);
        g.push(e.targetContent)
    }
})),
h.forEach((({

    candidate: e,
    used: n
}) => {

const o = e,
a = o.content  ||  o.contents[0];
(0   == =  n  &&  !t.includes(a)  ||  g.includes(a))  &&  (r.HSCore.Util.Content.removeContent(a), o.contents  &&  o.contents.slice(1).forEach((e => {

    r.HSCore.Util.Content.removeContent(e)
})))
})),
{

    fixedCOs: a,
    proposedCOs: o
}
}
async _postProcess(e, t, n, o) {

    const r = new Map;
    for (let n = 0; n < t.length; n++) {

        const o = t[n],
        a = e[n];
        r.set(o.targetContent.id, a)
    }
for (const e of t) {

    const a = r.get(e.targetContent.id);
    if (a) {

        if (e.hostId) {

            const o = t.find((t => t.id   == =  e.hostId));
            if (o) a.host = r.get(o.targetContent.id);
            else {

                const t = f.BodyOperator.createFromEntity(n),
                o = e.hostId.split("_");
                o.shift(),
                o.pop();
                t.boundFaces.find((e => e.type   == =  o.join("_")))
            }
    }
if (e.refRotationInfo  &&  "fixed"  ! ==   this.typeOfCompletion.get(e.targetContent)) {

    const {

        refContent: t,
        refContentOriginRotation: n,
        rotation: o
    } = e.refRotationInfo;
if ("fixed"   == =  this.typeOfCompletion.get(t)) {

    const e = {

        x: t.x,
        y: t.y
    };
r.get(t.id).ZRotation = n;
const i = -(o - n);
a.rotateAround(e, i)
}
}
"full"  ! ==   o  &&  "replace-products"  ! ==   o  ||  this.typeOfCompletion.set(e.targetContent, "fixed")
}
}
}
_addContentContentConstraints(e, t, n, o) {

    const r = new Map,
    a = (e, t, o = !0) => ({

        entity: e,
        root: n.root,
        face: t,
        movable: o
    }),
i = this.roomConstraints.contentContentConstraints.filter((t => o ? o.get(t.contentId)   == =  e.id : t.contentId   == =  e.id));
for (const c of i) {

    const {

        contentId: i,
        constraint: l
    } = c,
{

    selfFaceType: d,
    refFaceType: u,
    refContentId: h,
    distance: f
} = l.data,
g = this.contentIdToEntityObjectMap.get(o ? o.get(i) : i),
p = this.contentIdToEntityObjectMap.get(o ? o.get(h) : h);
if (!p) continue;
const y = this.contentToContentObjectMap.get(p.content);
if (t.includes(p.content)  &&  (p.content.XRotation  ! ==   y.rotation.x  ||  p.content.YRotation  ! ==   y.rotation.y  ||  p.content.ZRotation  ! ==   y.rotation.z)  ||  r.has(p.content)) {

    let t = r.get(p.content);
    void 0   == =  t  &&  (t = p.content.ZRotation, r.set(p.content, t)),
    e.refRotationInfo = {

        refContent: p.content,
        refContentOriginRotation: t,
        rotation: y.rotation.z
    }
}
if (g.isFixed) continue;
const m = !t.includes(p.content),
b = a(g, d),
v = a(p, u, m),
T = n ? .addEntityFaceConstraint(b.entity, b.face, v.entity, v.face);
T.value = void 0  ! ==   f ? f.toString() : T.value,
s.ConstraintUtil.addConstraintToEntity(b.entity, b.face, T)
}
}
_addContentToRegionConstraints(e, t, n, o, r) {

    const a = (e, t, o = !0) => ({

        entity: e,
        root: n.root,
        face: t,
        movable: o
    }),
i = this.roomConstraints.regionContentConstraints.filter((t => r ? r.get(t.contentId)   == =  e.id : t.contentId   == =  e.id)),
c = this.roomConstraints.contentContentConstraints.filter((t => r ? r.get(t.contentId)   == =  e.id : t.contentId   == =  e.id));
if (!c.length  ||  c.every((e => !o.some((t => t.id   == =  e.refContentId)))))
for (const e of i) {

    const {

        contentId: o,
        constraint: i
    } = e,
{

    selfFaceType: c,
    refFaceType: u,
    ratio: h
} = i.data;
let f = i.data.distance ? ? 0;
const g = this.contentIdToEntityObjectMap.get(r ? r.get(o) : o);
if (g.isFixed) continue;
const p = t,
y = a(g, c),
m = a(p, u, !1);
switch (i.type) {

    case l.ConstraintType.alignAsIs:
    const e = d.ContentConstraintObject.getContentBox3(g.content).getSize().x;
    f = -(p.XSize * h - e / 2);
    break;
    case l.ConstraintType.justifyAsIs:
    const t = d.ContentConstraintObject.getContentBox3(g.content).getSize().y;
    f = -(p.YSize * h - t / 2)
}
const b = n ? .addEntityFaceConstraint(y.entity, y.face, m.entity, m.face, !0);
b  &&  (b.value = void 0  ! ==   f ? f.toString() : b.value, s.ConstraintUtil.addConstraintToEntity(y.entity, y.face, b))
}
}
get layoutJSONs() {

    return this._layoutJSONs
}
set layoutJSONs(e) {

    this._layoutJSONs = e,
    this.categoryManager = new M(e)
}
get selectedLayoutIndex() {

    return this._selectedLayoutIndex
}
set selectedLayoutIndex(e) {

    this._selectedLayoutIndex = e
}
async shuffle(e = "completion") {

    const t = [];
    u.ContentUtils.getTargetContentsOnFloor(this.targetFloor).forEach((e => {

        "proposed"  ! ==   this.typeOfCompletion.get(e)  &&  t.push(e)
    }));
const n = t.reduce(((e, t) => (e.push(...t.metadata.categories), e)), []);
this.prevSearchCategoryIds.length > 0  &&  (n.every((e => this.prevSearchCategoryIds.includes(e)))  ||  await this.search(this.targetFloor)),
this.layoutJSONs  ||  await this.search(this.targetFloor);
let o = (this.selectedLayoutIndex + 1) % this.layoutJSONs.length;
await this.apply(o, e),
this.prevSearchCategoryIds = n
}
async subSearch(e, t, n, o) {

    const r = await p.ConstraintLayoutApi[e](n),
    a = `${
        e
    }(${
    t
}[${
    n.targetReduceStep
}])`;
return r.forEach((e => e.searchMethodName = a)),
S.default.log(`${
    a
} results:`, r.length),
o(r)
}
async search(e, t = {
}, n) {

const o = e ? ? this.targetFloor,
r = {

    contentsConcaveHullPolygonWKT: !1,
    floorPolygonWKT: !0,
    contentBoxesMultiPolygonWKT: !1,
    openings: !0,
    contents: !0
},
a = this._getSubSearchOptions(t);
let i = [];
for (const e of a) {

    const {

        whenSucceed: t,
        extractMethod: a,
        searchMethod: s
    } = e,
c = new h.RoomExtractor(o, r, "centroid")[a](),
l = new h.RoomExtractor(o, r, "none")[a](),
d = Math.min(c.length, 5),
u = [];
for (let t = 0; t < d; t++) {

    const r = c[t],
    i = l[t],
    d = {

        polygon: {

            centroid: r
        },
    numOfOuterCurves: r.numOfOuterCurves,
    roomTypes: e.roomTypes ? ? (0, y.getFloorRoomTypes)(o),
    strictMode: e.strictMode ? ? !0,
    completeLayout: e.completeLayout,
    mode: n,
    categoryIds: e.categoryIds,
    groupInfos: e.groupInfos,
    origin: "global-above-40",
    k: e.k ? ? 5,
    targetReduceStep: t,
    extractMethod: a
},
h = e => (e.forEach((e => {

    e.floorOuterForSolve = i.worldRawPath2dDump.outer, e.targetReduceStep = t, e.roomInfoCentroid = r, e.roomInfoNone = i
})), e);
u.push(this.subSearch(s, a, d, h))
}
const f = await Promise.all(u).then((e => e.reduce(((e, t) => [...e, ...t]), [])));
if (i.push(...f), f.length > 0  &&  "interrupt"   == =  t) break
}
return i = this.sortResults(i, t.roomTypes ? ? (0, y.getFloorRoomTypes)(o)),
"true"   == =  new URLSearchParams(window ? .location ? .search).get("CLLocalApi")  &&  window.clresults ? .length  &&  (i = window.clresults),
i.forEach((e => {

    e.floorOuterForSolve = e.floorOuterForSolve.map((e => (new b.Line2d).load(e)))
})),
this.layoutJSONs = i.map((e => {

    const t = JSON.parse(e.layout_json_string);
    if (e.world_raw_path_2d_dump) {

        const n = JSON.parse(e.world_raw_path_2d_dump);
        t.floorDump.worldRawPath2dDump.outer = n.outer.map((e => ({

            curve: e,
            faceTags: []
        })));
    const o = new b.Loop(n.outer.map((e => (new b.Line2d).load(e)))).getBoundingBox();
    t.floorDump.bound = {

        left: o.min.x,
        top: o.min.y,
        width: o.getSize().x,
        height: o.getSize().y
    }
}
return t
})),
this._completionContext.images = i.map((e => e.image)),
this.searchResults = i,
this.signal.dispatch({

    action: "output_search_results",
    payload: {

        floor: this.targetFloor,
        results: i,
        constraintLayout: this
    }
}),
i
}
sortResults(e, t) {

    let n;
    return n = t.includes("LivingRoom") ? I.livingDiningRoomSorter.sort(e) : t.includes("Bedroom") ? I.bedroomSorter.sort(e) : t.includes("Bathroom") ? I.bathroomSorter.sort(e) : I.bedroomSorter.sort(e),
    S.default.log("Sorter results: ", n),
    n
}
_getSubSearchOptions(e) {

    const t = "true"   == =  new URLSearchParams(window ? .location ? .search).get("CLSkeleton")  ||  e.useSkeleton;
    if (e.subSearchOptions ? .length) return e.subSearchOptions.map((t => ({

        ...e,
        ...t
    })));
return t ? [{

        ...e,
        strictMode: !0,
        extractMethod: "extractRoomBySkeleton",
        searchMethod: "layoutSearchGroupFloorOpening",
        whenSucceed: "interrupt"
    }] : [{

    ...e,
    strictMode: !0,
    extractMethod: "extractRoomMany",
    searchMethod: "layoutSearchGroupFloorOpening",
    whenSucceed: "interrupt"
}]
}
_convertOriginGroupRows(e) {

    const t = e => e.replace(/^\{
        |\
    }$|"/g, "").split(", ").filter((e => !!e)),
n = e => "t"   == =  e,
o = e => parseFloat(e);
return e.length > 0  &&  "string"  ==  typeof e[0].category_ids ? e.map((e => ({

    ...e,
    category_ids: t(e.category_ids),
    content_types: t(e.content_types),
    ignore_box_ids: t(e.ignore_box_ids),
    is_ignore_group_box: n(e.is_ignore_group_box),
    is_valid: n(e.is_valid),
    member_ids: t(e.member_ids),
    score: o(e.score),
    x_length: o(e.x_length),
    y_length: o(e.y_length),
    z_rotation_in_degree: o(e.z_rotation_in_degree)
}))) : e
}
async searchGroupInfos(e) {

    const {

        floor: t,
        designId: n,
        roomId: o
    } = e, r = t.roomType, a = p.ConstraintLayoutApi.groupSearch;
let i = await a({

    designId: n,
    roomId: `${
        n
    }_${
    t.roomType
}_${
o
}`
});
if (!i  ||  0   == =  i.length) return;
i = i.filter((e => (0, y.isSupportRoomType)(e.room_type))), S.default.log("groupRows", i);
let s = i.filter((e => e.room_id   == =  `${
    n
}_${
t.roomType
}_${
o
}`));
if (0   == =  s.length  &&  (s = i.filter((e => e.room_type   == =  r)), 0   == =  s.length)) {

    const e = (0, y.getFloorRoomTypes)(t);
    s = i.filter((t => e.includes(t.room_type)))
}
if (s.length > 0) {

    const e = {
    };
s.forEach((t => {

    e[t.room_id] ? e[t.room_id].push(t) : e[t.room_id] = [t]
}));
const t = Object.values(e);
t.sort(((e, t) => t.length - e.length));
const n = this._convertOriginGroupRows(t[0]);
S.default.log("matchedGroupRows", n);
const o = await v.GroupUtil.convertOriginDataToInspirationData(n);
if (o) return {

    data: o,
    matchedGroupRows: n
}
}
}
async searchWholeHouseGroupInfos(e) {

    const {

        designId: t
    } = e, n = p.ConstraintLayoutApi.groupSearch;
let o = await n({

    designId: t
});
if (!o  ||  0   == =  o.length) return;
o = o.filter((e => (0, y.isSupportRoomType)(e.room_type))), S.default.log("groupRows", o);
const r = {
};
o.forEach((e => {

    r[e.room_id] ? r[e.room_id].push(e) : r[e.room_id] = [e]
}));
const a = [],
i = [];
Object.entries(r).forEach((e => {

    i.push(e)
}));
for (let e = 0; e < i.length; e++) {

    const t = i[e],
    [n, o] = t,
    [r, s, c] = n.split("_"),
    l = this._convertOriginGroupRows(o),
    d = await v.GroupUtil.convertOriginDataToInspirationData(l);
    d  &&  a.push({

        roomType: s,
        data: d,
        matchedGroupRows: l,
        floorId: c
    })
}
return a
}
async completeLayout(e, t, n) {

    if (e   == =  this.targetFloor) {

        this._completionContext.fixedContents = n, this.layoutJSONs ? .length  ||  await this.search(e);
        let o = Math.min(t, Math.max((this.layoutJSONs ? .length ? ? 0) - 1, 0));
        S.default.log(`[completeLayout] results length: ${
            this.layoutJSONs?.length
        }`), S.default.log(`[completeLayout] layout index: ${
        o
    }`);
let r = this.selectedLayoutIndex;
this.selectedLayoutIndex = o, this._completionContext.resultImage = this._completionContext.images[o];
const a = this.layoutJSONs[this.selectedLayoutIndex].contentDumps.reduce(((e, t) => (e.push(...t.categories), e)), []);
this._completionContext.categories = a.filter((e => !n.some((t => t.metadata.categories[0]   == =  e)))), await this.apply(void 0, "completion-all"), this.selectedLayoutIndex = r
}
return this._completionContext
}
async getBestIndexFromLLM(e, t = 6) {

    return 0
}
unListenFloorSignals() {

    this.signalHook ? .unlistenAll(), this.signalHook ? .dispose(), this.signalHook = void 0
}
clear() {

    this._layoutJSONs = void 0, this.selectedLayoutIndex = -1
}
dispose() {

    this.unListenFloorSignals()
}
}
t.ConstraintLayout = R;
class M {

    constructor(e) {

        this._allCategoryIds = new Set, this.availableCategoryGroups = [];
        for (const t of e) {

            const {

                contentDumps: e
            } = t;
        for (const t of e)
        for (const e of t.categories) this._allCategoryIds.add(e)
    }
for (const e of g.completionCategoryIdSteps) e.some((e => this._allCategoryIds.has(e)))  &&  this.availableCategoryGroups.push({

    status: "free",
    ids: e
});
this.availableCategoryGroups.length  ||  S.default.error("Not found available category in layouts"), this.index = 0
}
current() {

    return this._current() ? .ids ? ? []
}
_current() {

    return this.availableCategoryGroups.at(this.index)
}
next() {

    const e = this._current();
    let t;
    do {

        this.index = (this.index + 1) % this.availableCategoryGroups.length, t = this._current()
    } while ("used"   == =  t ? .status  &&  t  ! ==   e);
return t ? .ids ? ? []
}
prev() {

    const e = this._current();
    let t;
    do {

        this.index = (this.index - 1) % this.availableCategoryGroups.length, t = this._current()
    } while ("used"   == =  t ? .status  &&  t  ! ==   e);
return t ? .ids ? ? []
}
occupy() {

    const e = this._current();
    e  &&  (e.status = "used")
}
release(e) {

    const t = this.availableCategoryGroups.filter((t => e.some((e => t.ids.includes(e)))));
    for (const e of t) e.status = "free"
}
rest() {

    const e = new Map;
    for (const t of this.availableCategoryGroups) {

        const {

            ids: n,
            status: o
        } = t;
    if ("used"   == =  o)
    for (const t of n) e.set(t, !0)
}
return Array.from(this._allCategoryIds).filter((t => !e.get(t)))
}
}
}

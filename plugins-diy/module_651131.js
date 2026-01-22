/**
 * Module: module_651131
 * Original ID: 651131
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.convertDesignMeta = function(e) {

    var t,
    n,
    a = o.default.cloneDeep(e);
    for (var i in a.grossFloorArea = a.area, a.contentCount = null  ! ==   (t = null   == =  (n = a.layers)  ||  void 0   == =  n ? void 0 : n.reduce((function(e, t) {

        return e  +=  t.contentCount
    }), 0))  &&  void 0  ! ==   t ? t : a.contentCount, a.rooms.forEach((function(e) {

    for (var t in delete e.contentsInRoom, delete e.estimatedRoomType, e) e.hasOwnProperty(t)  &&  "boolean"  ==  typeof e[t]  &&  (e[t] = e[t] ? 1 : 0)
})), delete a.area, delete a.layers, a) a.hasOwnProperty(i)  &&  "boolean"  ==  typeof a[i]  &&  (a[i] = a[i] ? 1 : 0);
return a.rooms = JSON.stringify(a.rooms),
["windowTypes",
    "doorTypes",
    "structureTypes",
    "largeContentTypes",
    "manualLightBasedTemplateName"].forEach((function(e) {

    a[e], a[e] = r(a[e])
})),
a
},
t.getStructNameOfType = function(e) {

    switch (e) {

        case "flue":
        return "烟道";
        case "squareColumn":
        return "方柱";
        case "circleColumn":
        return "圆柱";
        case "riser":
        return "包立管";
        default:
        return e
    }
},
t.lightTemplateNameToChinese = function(e) {

    var t = i[e];
    if (t) return t;
    return e
};
var o = a(n(873185)),
i = {

    "intelligent-general": "通用雅致",
    "intelligent-day-realistic": "白天写实",
    "intelligent-assembly": "全屋定制",
    "intelligent-night": "夜晚",
    "intelligent-day-chilly-3": "清新",
    "intelligent-day-nature-3": "白天自然3.0",
    "normal-day-outdoor": "户外",
    "normal-empty-3": "空白模板2.0",
    "normal-empty": "空白模板",
    general: "通用雅致",
    "day-realistic": "白天写实",
    assembly: "全屋定制",
    night: "夜晚",
    "day-chilly-3": "清新",
    "day-nature-3": "白天自然3.0",
    "day-outdoor": "户外"
};
var r = function(e) {

    return "".concat(e.join(", "))
}
}

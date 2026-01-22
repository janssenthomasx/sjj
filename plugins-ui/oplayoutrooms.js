/**
 * Module: OpLayoutRooms
 * Original ID: 113244
 * Exports: OpLayoutRooms
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpLayoutRooms = void 0;
var o = i(n(796219)),
a = i(n(751224)),
r = i(n(420799)),
s = i(n(684190)),
l = i(n(999944)),
c = i(n(126007)),
u = i(n(474653)),
d = i(n(690294)),
p = n(75631),
h = n(901869),
f = n(509328);

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var a,
r = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    s = !0,
    a = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw a
}
}
}
}

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function v(e, t, n) {

    return t = (0, u.default)(t),
    (0, c.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
var b = function(e) {

    return e[e.ConstraintLayout = 0] = "ConstraintLayout",
    e[e.SmartLayout = 1] = "SmartLayout",
    e[e.MixLayout = 2] = "MixLayout",
    e
}(b  ||  {
});
window.HomeGptLayoutType = b.SmartLayout;
t.OpLayoutRooms = function(e) {

    function t() {

        var e;
        return (0, s.default)(this, t),
        (e = v(this, t))._isWhole = void 0,
        e._templateMap = void 0,
        e._roomMap = void 0,
        e._applyIndex = void 0,
        e._layoutType = void 0,
        e._messageObj = void 0,
        e._isWhole = !1,
        e._templateMap = new Map,
        e._roomMap = new Map,
        e._applyIndex = 0,
        e._layoutType = b.SmartLayout,
        e.app.cmdManager.signalCommandTerminated.listen(e.onCommandTerminated, e),
        e
    }
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "handler",
        get: function() {

            return this.app.pluginManager.getPlugin(HSFPConstants.PluginType.HomeGPT).handler
        }
}, {

key: "getRoomLists",
value: function() {

    var e = [];
    return this.app.floorplan.scene.activeLayer.forEachFloor((function(t) {

        return e.push({

            floor: t,
            options: {
            },
        roomType: t.roomType
    })
})), e
}
}, {

key: "isWholeHouseLayout",
value: function(e) {

    return "wholeHouse"   == =  e
}
}, {

key: "onExecute",
value: function(e) {

    this._messageObj = e;
    var t = this._messageObj.params;
    if (1  ! ==   e.isQuestionTone  &&  t  &&  "Layout"   == =  t.subType  &&  (t.roomId  ||  t.roomType  ||  this.isWholeHouseLayout(t.layoutType)))
    if (e.isFuncDone = !0, this._messageObj.isFuncDone = !0, this.checkCommandSupport()) {

        var n = this.getRoomLists();
        if (0  ! ==   n.length) {

            this._isWhole = this.isWholeHouseLayout(t.layoutType);
            var i = [];
            if (!this._isWhole)
            if (t.isSelected) {

                var o = n.find((function(e) {

                    return e.floor.id  ==  t.inputRoomId
                }));
            o  &&  i.push(o)
        } else 0  ==  (i = t.roomId.split(", ").map((function(e) {

        return n.find((function(t) {

            return t.floor.id  ==  e.replace(/\s/g, "")
        }))
})).filter((function(e) {

return !!e
}))).length  &&  t.roomType  &&  (t.roomType.split(", ").forEach((function(e) {

var t, o, a = e.replace(/\s/g, ""),
s = n.filter((function(e) {

    var t;
    return (null   == =  (t = e.floor.roomType)  ||  void 0   == =  t ? void 0 : t.toLowerCase())   == =  (null  ==  a ? void 0 : a.toLowerCase())
}));
s.length > 0 ? (t = i).push.apply(t, (0, r.default)(s)) : (s = n.filter((function(e) {

    return a  &&  e.floor.roomType  &&  (0, h.isSameRoomType)(a, e.floor.roomType)
}))).length  &&  (o = i).push.apply(o, (0, r.default)(s))
})), i = i.filter((function(e) {

return !!e
})));
if (!this._isWhole  &&  0  ==  i.length  &&  t.roomType) {

    var a = t.roomType.split(", "),
    s = "";
    return a.forEach((function(e, t) {

        var n = ResourceManager.getString("model_roomtype_".concat(e.replace(/\s/g, "")));
        n  &&  (s  +=  "".concat(n), t  ! ==   a.length - 1  &&  (s  +=  "、"))
    })), s  +=  ResourceManager.getString("homegpt_layout_room_type_not_in_design"), void this.onFinish("fail", s, e)
}
var l = HSApp.Util.Url.getQueryStrings();
this._layoutType = 0  ==  l.layout ? b.ConstraintLayout : b.SmartLayout, this._isWhole  &&  this._layoutType   == =  b.ConstraintLayout  &&  (i = n), !this._isWhole  &&  i.length > 1 ? this.showMultipleRoomTypesSelect(i, e) : this.layout(i, e)
} else this.onFinish("fail", ResourceManager.getString("homegpt_layout_room_empty_rooms"), e)
} else this.onFinish("success", ResourceManager.getString("homegpt_layout_room_env_tip"), e);
else this.onFinish("success", e.reply, e)
}
}, {

key: "layout",
value: (i = (0, a.default)(o.default.mark((function e(t, n) {

    var i, a, r, s, l, c = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (i = [], this._isWhole) {

                e.next = 5;
                break
            }
        if (!(a = t.filter((function(e) {

            return e.floor  &&  !e.floor.roomType
        }))).length) {

        e.next = 2;
        break
    }
return r = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ConstraintLayout), e.next = 1, r.handleEstimateRoomType(a);
case 1:
s = e.sent, t.forEach((function(e) {

    var t, n = e.floor.roomType;
    n  ||  (n = null   == =  (t = s.find((function(t) {

        return t.floor  ==  e.floor
    })))  ||  void 0   == =  t ? void 0 : t.estimatedRoomType, e.estimatedRoomType = n), c.getRoomSearchType(n)  &&  i.push(e)
})), e.next = 3;
break;
case 2:
i = t.filter((function(e) {

    return !!c.getRoomSearchType(e.floor.roomType)
}));
case 3:
if (0  !=  i.length) {

    e.next = 4;
    break
}
return this.onFinish("fail", ResourceManager.getString("homegpt_layout_room_type_not_in_design"), n), e.abrupt("return");
case 4:
e.next = 6;
break;
case 5:
i = t;
case 6:
e.prev = 6, l = this._layoutType, e.next = l   == =  b.ConstraintLayout ? 7 : 8;
break;
case 7:
return this.constraintLayout(i, n), e.abrupt("continue", 9);
case 8:
return this.smartDesignLayout(i, n), e.abrupt("continue", 9);
case 9:
e.next = 11;
break;
case 10:
e.prev = 10, e.catch(6), this.onFinish("fail", ResourceManager.getString("homegpt_layout_room_error"), n);
case 11:
case "end":
return e.stop()
}
}), e, this, [
[6, 10]
])
}))), function(e, t) {

return i.apply(this, arguments)
})
}, {

key: "constraintLayout",
value: function(e, n) {

    var i = this,
    o = this.app.transManager.startSession();
    this.app.pluginManager.getPlugin(HSFPConstants.PluginType.ConstraintLayout).handleApplyRooms(e).then((function(e) {

        o.commit();
        var a = t.getRecommendedOperationTypes(t.getId());
        n.recommendedOperationTypes = a, e.filter((function(e) {

            return !!e
        })).length > 0 ? i.onFinish("success", ResourceManager.getString("homegpt_layout_room_some_failed"), n) : i.onFinish("success", ResourceManager.getString("homegpt_layout_room_success"), n)
})).catch((function(e) {

o.commit(), i.onFinish("fail", ResourceManager.getString("homegpt_layout_room_error"), n)
}))
}
}, {

key: "smartDesignLayout",
value: function(e, t) {

    var n = this,
    i = "true"   == =  HSApp.Util.Url.getQueryStrings().AICopilotTest,
    o = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog),
    a = HSApp.PartnerConfig,
    r = a.PRODUCTS_WHOLEHOUSE_AREA_RANGE,
    s = a.PRODUCTS_ROOM_TYPE,
    l = a.PRODUCTS_ROOM_STYLE,
    c = a.PRODUCTS_WHOLEHOUSE_BEDROOM_COUNT;
    if (this.handler.collectRestoreData(e.length ? e.map((function(e) {

        return e.floor
    })) : void 0), 1   == =  e.length) {

    var u = e[0],
    d = new Map,
    p = u.floor,
    h = p.roomType  ||  u.estimatedRoomType,
    g = this.getAreaRange(p.getArea(), !0);
    d.set(r, {

        id: "attr-customized-roomsizerange-".concat(g)
    }), d.set(s, {

    id: this.getRoomSearchType(h)
}), t.params.style  &&  d.set(l, {

id: t.params.style
});
var m = this._getTemplateSearchKey(g, h, null, t.params.style);
this._roomMap.set(p, m), o.QueryTemplate(d, !0, i ? [2, 8] : [2]).then((function(i) {

    var o = n.sortTemplateBySimilar(i.items, p.getArea(), t.params.style);
    n._templateMap.set(m, o), 0   == =  o.length ? n.constraintLayout(e, t) : n.showSelectionUI(o, t), (0, f.markAutomatedMatchTemplate)("singleRoom", o, {

        area: p.getArea(),
        roomType: h,
        style: t.params.style
    }), (0, f.markAutomatedRoomId)(p.id)
}))
} else if (this._isWhole) {

var v = new Map,
y = 0;
this.app.floorplan.scene.activeLayer.forEachFloor((function(e) {

    y  +=  e.getArea()
}));
var b = this.getAreaRange(y, !1),
_ = i  &&  this.getBedRoomCount()  ||  null;
v.set(r, {

    id: "attr-customized-roomsizerange-".concat(b)
}), v.set(c, {

id: "attr-customized-bedroomcount-".concat(_)
}), t.params.style  &&  v.set(l, {

id: t.params.style
});
var C = this._getTemplateSearchKey(b, null, _, t.params.style);
this._roomMap.set(null, C), o.QueryTemplate(v, !1, i ? [2, 8] : [2]).then((function(i) {

    var o = n.sortTemplateBySimilar(i.items, y, t.params.style);
    n._templateMap.set(C, o), 0   == =  o.length ? n.constraintLayout(e, t) : n.showSelectionUI(o, t), (0, f.markAutomatedMatchTemplate)("whole", o, {

        area: y,
        roomCount: _,
        style: t.params.style
    })
}))
} else this.onFinish("fail", ResourceManager.getString("homegpt_layout_room_not_exist"), t)
}
}, {

key: "smartLayoutByTemplate",
value: (n = (0, a.default)(o.default.mark((function e(t) {

    var n, i, a, r, s, l, c, u = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            n = [], i = new Map, a = [], r = g(this._roomMap), e.prev = 1, l = o.default.mark((function e() {

                var t, r, l, c;
                return o.default.wrap((function(e) {

                    for (;;) switch (e.prev = e.next) {

                        case 0:
                        t = s.value, (r = u._templateMap.get(t[1])) ? null  !=  (l = i.get(t[1]))  &&  l.includes(u._applyIndex) ? (c = Math.round(Math.random() * (r.length - 1 - l.length)), l.forEach((function(e) {

                            return e  <=  c  &&  c++
                        })), c = c < 0  ||  c  >=  r.length ? u._applyIndex : c, n.push({

                        room: t[0],
                        stylerTemplate: r[c]
                    }), l.push(c)) : (n.push({

                    room: t[0],
                    stylerTemplate: r[u._applyIndex]
                }), l ? l.push(u._applyIndex) : i.set(t[1], [u._applyIndex])) : u._isWhole ? a = u.getRoomLists() : t[0]  &&  a.push({

                floor: t[0],
                options: {
                }
        });
    case 1:
    case "end":
    return e.stop()
}
}), e)
})), r.s();
case 2:
if ((s = r.n()).done) {

    e.next = 4;
    break
}
return e.delegateYield(l(), "t0", 3);
case 3:
e.next = 2;
break;
case 4:
e.next = 6;
break;
case 5:
e.prev = 5, c = e.catch(1), r.e(c);
case 6:
return e.prev = 6, r.f(), e.finish(6);
case 7:
if (0  !=  n.length  ||  0  !=  a.length) {

    e.next = 8;
    break
}
return e.abrupt("return", !1);
case 8:
return a.length > 0  &&  (0  ==  n.length ? this.constraintLayout(a, t) : this.app.pluginManager.getPlugin(HSFPConstants.PluginType.ConstraintLayout).handleApplyRooms(a).catch((function() {

    return !1
}))), n.length > 0  &&  ((0, f.markAutomatedLayoutInfo)(n), this.handler.onSmartLayout(n), (0, h.trackLog)("Home.Copilot.Layout.Confirm", "点击布局户型", {

templateInfos: n
})), e.abrupt("return", !0);
case 9:
case "end":
return e.stop()
}
}), e, this, [
[1, 5, 6, 7]
])
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "restore",
value: function() {

    var e = this;
    if (!this.isAIMode()) {

        var t = [function() {

                e.handler.restoreLayout(), (0, h.trackLog)("Home.Copilot.Layout.Restore", "恢复之前布局")
            }],
    n = "".concat(ResourceManager.getString("livehint_autotyler_apply_design_succeeded")),
    i = "&nbsp;
    &nbsp;
    <span class='action auto-recommend-live-hint-button auto-recommend-live-hint-normal-button'>".concat(ResourceManager.getString("recommend_reset"), "</span>"),
    o = {

        status: LiveHint.statusEnum.completed,
        canclose: !0,
        append: i
    };
LiveHint.show(n, void 0, t, o)
}
}
}, {

key: "onCommandTerminated",
value: function(e) {

    if (e.data.cmd.type   == =  HSFPConstants.CommandType.HomeGptSmartLayout)
    if (e.data.cmd.existFailRooms  &&  e.data.cmd.failRooms.length  ==  this._roomMap.size) this.smartLayoutByTemplate(this._messageObj);
    else {

        var n = t.getRecommendedOperationTypes(t.getId());
        this._messageObj.recommendedOperationTypes = n, this.onFinish("success", ResourceManager.getString("homegpt_layout_room_success"), this._messageObj), this.restore(), (0, f.markAutomatedInfo)(f.HomeGptStateEnum.Finished, "")
    }
}
}, {

key: "getAreaRange",
value: function(e, t) {

    return "true"   == =  HSApp.Util.Url.getQueryStrings().AICopilotTest ? t ? e < 10 ? "le15" : e < 20 ? "10-20" : e < 40 ? "20-40" : "ge40" : e < 60 ? "le60" : e < 100 ? "60-100" : e < 140 ? "100-140" : "ge140" : t ? e < 10 ? "le15" : e < 20 ? "5-30" : e < 40 ? "10-60" : "ge20" : e < 60 ? "le80" : e < 100 ? "30-130" : e < 140 ? "50-180" : "ge70"
}
}, {

key: "getBedRoomCount",
value: function() {

    var e = 0;
    return this.getRoomLists().forEach((function(t) {

        "Bedroom"   == =  (0, h.getRoomGeneralType)(t.roomType)  &&  e++
    })), e
}
}, {

key: "getRoomSearchType",
value: function(e) {

    var t = (0, h.getRoomGeneralType)(e);
    if (this._layoutType  ==  b.ConstraintLayout) {

        if ("KidsRoom"   == =  t) return "Bedroom";
        if ("Library"   == =  t) return "Bedroom";
        if ("Kitchen"   == =  t) return
    }
return t
}
}, {

key: "showSelectionUI",
value: function(e, t) {

    var n, i = this;
    if (1   == =  e.length) return t.result = {

        actionType: "apply"
    }, void(this.smartLayoutByTemplate(t)  ||  this.onFinish("fail", ResourceManager.getString("homegpt_layout_room_error"), t));
var o = [{

        index: 1,
        label: ResourceManager.getString("plugin_style_btn_apply")
    }, {

    index: 0,
    label: ResourceManager.getString("cancel")
}],
a = {

    type: "blockOption",
    options: e.map((function(e) {

        return {

            label: e.image,
            value: e.image
        }
})),
value: null   == =  (n = e[this._applyIndex])  ||  void 0   == =  n ? void 0 : n.image,
ossImageParam: "image/resize, m_fill, h_100, w_100",
isHiddenWatermark: "ezhome"   == =  HSApp.Config.TENANT,
onClick: function(t) {

    i._applyIndex = e.findIndex((function(e) {

        return e.image   == =  t
    }))
}
};
this.onQuerySelection(ResourceManager.getString("homegpt_create_floor_plan_choose_tip"), o, (function(e) {

    1  ==  e ? (t.result = {

        actionType: "apply"
    }, i.smartLayoutByTemplate(t)  ||  i.onFinish("fail", ResourceManager.getString("homegpt_layout_room_error"), t)) : 0  ==  e  &&  (t.result = {

    actionType: "cancel"
}, i.onFinish("success", ResourceManager.getString("homegpt_layout_room_apply_cancel"), t), (0, h.trackLog)("Home.Copilot.Layout.Cancel", "点击取消布局户型"))
}), a)
}
}, {

key: "showMultipleRoomTypesSelect",
value: function(e, t) {

    var n = this,
    i = [{

            index: 1,
            label: ResourceManager.getString("homegpt_layout_room_confirm")
        }, {

        index: 0,
        label: ResourceManager.getString("homegpt_render_cam_point_cancel_tip")
    }],
o = e.map((function(e) {

    var t, n, i;
    return {

        label: (null  ==  e  ||  null   == =  (t = e.floor)  ||  void 0   == =  t ? void 0 : t.roomTypeDisplayName)  ||  ResourceManager.getString("model_roomtype_".concat(null  ==  e  ||  null   == =  (n = e.floor)  ||  void 0   == =  n ? void 0 : n.roomType.replace(/\s/g, ""))),
        value: null  ==  e  ||  null   == =  (i = e.floor)  ||  void 0   == =  i ? void 0 : i.id,
        room: null  ==  e ? void 0 : e.floor
    }
})),
a = e.filter((function(e) {

    return o[0].value   == =  e.floor.id
}))[0];
(0, h.selectedTargetRoom)(o[0].room);
var r = {

    type: "radio",
    options: o,
    value: o[0].value,
    onChange: function(t) {

        a = e.filter((function(e) {

            return t   == =  e.floor.id
        }))[0], (0, h.selectedTargetRoom)(a.floor)
}
};
this.onQuerySelection(ResourceManager.getString("homegpt_layout_mutiple_room_type_tip"), i, (function(e) {

    if (1  ==  e)
    if (a) {

        var i = [a];
        n.layout(i, t)
    } else n.onFinish("success", ResourceManager.getString("homegpt_layout_mutiple_room_type_not_choose"), t);
else 0  !=  e  &&  -1  !=  e  ||  n.onFinish("success", ResourceManager.getString("homegpt_layout_mutiple_room_type_cancel_choose"), t)
}), r), (0, h.trackLog)("Home.Copilot.Layout.InputMultipleRoomType", "多个房间布局选择弹框曝光")
}
}, {

key: "_getTemplateSearchKey",
value: function(e, t, n, i) {

    return "".concat(this._isWhole ? "true" : "false", "-").concat(e  ||  "null", "-").concat(t  ||  "null", "-").concat(n  ||  0, "-").concat(i  ||  "null")
}
}, {

key: "sortTemplateBySimilar",
value: function(e, t, n) {

    var i = this,
    o = 0,
    a = 0,
    r = 0;
    this._isWhole  &&  this.app.floorplan.scene.activeLayer.forEachFloor((function(e) {

        var t = (0, h.getRoomGeneralType)(e.roomType);
        "Bedroom"   == =  t ? a++ : "Bathroom"   == =  t ? o++ : "LivingDiningRoom"   == =  t  &&  r++
    }));
var s = function(e) {

    var i = e.bathroomCount,
    s = e.bedroomCount,
    l = e.livingroomCount,
    c = e.roomArea,
    u = e.roomStyle,
    d = t - c;
    d = d > 0 ? .16 * d : .3 * Math.abs(d);
    var p = a - s;
    p = p > 0 ? .6 * p : 1.5 * Math.abs(p);
    var h = r - l,
    f = o - i;
    return d + p + (h = 0  !=  h ? 1 : 0) + (f = f > 0 ? .6 * f : 1.5 * Math.abs(f)) + (u  &&  n  &&  n  ==  u ? 0 : 2)
},
l = function(e) {

    var i = e.roomArea,
    o = e.roomStyle,
    a = t - i;
    return (a = a > 0 ? .16 * a : .3 * Math.abs(a)) + (o  &&  n  &&  n  ==  o ? 0 : 2)
},
c = e.sort((function(e, t) {

    return (i._isWhole ? s(e.customizedRoom) : l(e.customizedRoom)) - (i._isWhole ? s(t.customizedRoom) : l(e.customizedRoom))
}));
return "true"   == =  HSApp.Util.Url.getQueryStrings().AICopilotTest ? (0, h.shuffleArray)(c) : (0, h.shuffleArray)(c).slice(0, 4)
}
}, {

key: "cleanup",
value: function() {

    this.app.cmdManager.signalCommandTerminated.unlisten(this.onCommandTerminated, this), this._templateMap.clear(), this._roomMap.clear(), this._applyIndex = 0, this._messageObj = null
}
}], [{

key: "getId",
value: function() {

    return p.OperationId.LayoutRooms
}
}]);
var n,
i
}(p.BaseOperation)
}

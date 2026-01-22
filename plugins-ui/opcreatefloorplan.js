/**
 * Module: OpCreateFloorPlan
 * Original ID: 813023
 * Exports: OpCreateFloorPlan
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpCreateFloorPlan = void 0;
var o = i(n(796219)),
a = i(n(751224)),
r = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
c = i(n(474653)),
u = i(n(690294)),
d = n(635589),
p = n(901869),
h = n(509328),
f = n(75631);

function g(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.OpCreateFloorPlan = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = g(this, t))._templateDesign = void 0,
        e._templateIndex = void 0,
        e._templateDesign = [],
        e._templateIndex = 0,
        e
    }
return (0, u.default)(t, e),
(0, s.default)(t, [{

        key: "onExecute",
        value: function(e) {

            var n = e.params,
            i = n.subType,
            o = n.area,
            a = n.Bedroom,
            r = n.LivingRoom,
            s = n.Bathroom;
            i  ! ==   t.getType()  ||  i   == =  t.getType()  &&  0   == =  o  &&  0  ==  a  &&  0  ==  r  &&  0  ==  s ? this.onFinish("success", e.reply, e) : (e.isFuncDone = !0, this.checkCommandSupport() ? this.createFloorPlanProcess(e) : this.onFinish("success", ResourceManager.getString("homegpt_create_floor_plan_env_tip"), e))
        }
}, {

key: "createFloorPlanProcess",
value: function(e) {

    var t = this,
    n = e.params,
    i = n.area,
    o = n.Bedroom,
    a = n.LivingRoom,
    r = n.Bathroom,
    s = n.isAreaExitUnit,
    l = i,
    c = this.app.floorplan.displayAreaUnit;
    s  ||  c   == =  d.HSCore.Util.Unit.LengthUnitTypeEnum.meter  ||  (l = (0, p.convertAreaToSettingUnit)(i, c));
    var u = HSApp.Util.Url.getQueryStrings();
    this.app.pluginManager.getPlugin(HSFPConstants.PluginType.ConstraintLayout).handleSearchDesigns({

        k: 20,
        area: l < 1 ? 40 * o : l,
        bedroomNum: o,
        livingroomNum: a,
        bathroomNum: r
    }).then((function(e) {

    "true"   == =  u.AICopilotTest ? t._templateDesign = (0, p.shuffleArray)(e.slice(0, 20)) : t._templateDesign = (0, p.shuffleArray)(e.slice(0, 8))
})).catch((function() {

t.errorMessage(e)
})).then((function() {

t._templateDesign.length > 1 ? t.createFloorPlanMessage(e) : t.createFloorPlanAction(e)
}))
}
}, {

key: "createFloorPlanMessage",
value: function(e) {

    var t, n = this,
    i = [{

            index: 1,
            label: ResourceManager.getString("homegpt_create_room_recreate")
        }, {

        index: 0,
        label: ResourceManager.getString("plugin_cadunderlay_mld_cancel")
    }],
o = {

    type: "blockOption",
    options: this._templateDesign.map((function(e) {

        return {

            label: e.thumbnailUrl,
            value: e.thumbnailUrl
        }
})),
value: null   == =  (t = this._templateDesign[this._templateIndex])  ||  void 0   == =  t ? void 0 : t.thumbnailUrl,
onClick: function(e) {

    n._templateIndex = n._templateDesign.findIndex((function(t) {

        return t.thumbnailUrl   == =  e
    }))
}
};
this.onQuerySelection(ResourceManager.getString("homegpt_create_floor_plan_choose_tip"), i, (function(t) {

    1  ==  t ? n.createFloorPlanAction(e) : (e.result = {

        actionType: "cancel"
    }, n.onFinish("success", ResourceManager.getString("homegpt_create_room_save_cancel"), e), (0, p.trackLog)("Home.Copilot.CreateFloorPlan.Cancel", "点击取消创建户型"))
}), o)
}
}, {

key: "createFloorPlanAction",
value: function(e) {

    var t = this;
    if (this.app.designMetadata.get("designId")  ||  (0, p.getRoomLists)().length > 0) {

        this.onProcess(ResourceManager.getString("homegpt_create_floor_plan_save_current_design"));
        var n = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence),
        i = function(o) {

            n.signalSaveCancel.unlisten(i), t.onFinish("fail", ResourceManager.getString("userStrings_saveEtext"), e)
        };
    n.signalSaveCancel.listen(i), n.save(!1, !0, !0).then((function() {

        n.signalSaveCancel.unlisten(i), e.result = {

            actionType: "create"
        }, t.createFloorplan(e)
}))
} else e.result = {

actionType: "create"
}, this.createFloorplan(e)
}
}, {

key: "createFloorplan",
value: function(e) {

    var t, n = this,
    i = this._templateDesign[this._templateIndex];
    if (null  ==  i  ||  null   == =  (t = i.designJsonUrl)  ||  void 0   == =  t ? void 0 : t.startsWith("http")) try {

        (0, h.markAutomatedCreateInfo)(i.designJsonUrl), this.onProcess(ResourceManager.getString("homegpt_create_floor_plan_doing")), NWTK.ajax.get(i.designJsonUrl, {

            dataType: "text"
        }).then(function() {

        var t = (0, a.default)(o.default.mark((function t(a) {

            var r, s;
            return o.default.wrap((function(t) {

                for (;;) switch (t.prev = t.next) {

                    case 0:
                    return r = HSApp.Util.Url.replaceParamsInUrl({

                        assetId: ""
                    }), HSApp.Util.Url.addWindowHistoryState("assetId", "", r), s = JSON.parse(a), t.next = 1, n.app.openDocument(s);
                case 1:
                n.app.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).save(!1, !0, !0).then((function() {

                    n.successMessage(i, e)
                }));
            case 2:
            case "end":
            return t.stop()
        }
}), t)
})));
return function(e) {

    return t.apply(this, arguments)
}
}())
} catch (t) {

this.errorMessage(e)
} else this.errorMessage(e);
(0, p.trackLog)("Home.Copilot.CreateFloorPlan.Confirm", "点击创建户型", {

    floorInfo: i
})
}
}, {

key: "successMessage",
value: function(e, n) {

    var i = t.getRecommendedOperationTypes(t.getId());
    n.recommendedOperationTypes = i;
    var o = this.getSuccessMsg(e.area);
    n.result = e, n.result.actionType = "ok", this.onFinish("success", o, n)
}
}, {

key: "getSuccessMsg",
value: function(e) {

    var t = this.rectifyRoomsCount(),
    n = t.bedroomNum,
    i = t.livingroomNum,
    o = t.bathroomNum,
    a = "string"  ==  typeof e ? parseFloat(e).toFixed(2) : e.toFixed(2),
    r = (0, p.unitMapToSquareUnit)(Number.parseFloat(a), this.app.floorplan.displayAreaUnit),
    s = "".concat(ResourceManager.getString("homegpt_create_floor_plan_success").replace(/{
        AreaPlaceholder
    }/g, "".concat(r)));
return n > 0  &&  (s = s.concat(ResourceManager.getString("homegpt_create_floor_plan_success_bedRoom_num").replace(/{
    BedroomNumPlaceholder
}/g, "".concat(n)))), i > 0  &&  (s = s.concat(ResourceManager.getString("homegpt_create_floor_plan_success_livingRoom_num").replace(/{
LivingroomNumPlaceholder
}/g, "".concat(i)))), o > 0  &&  (s = s.concat(ResourceManager.getString("homegpt_create_floor_plan_success_BathbedRoom_num").replace(/{
BathroomNumPlaceholder
}/g, "".concat(o)))), s = s.substring(0, s.length - 1) + ResourceManager.getString("size_limit_content_3")
}
}, {

key: "errorMessage",
value: function(e) {

    this.onFinish("fail", ResourceManager.getString("homegpt_create_floor_plan_fail"), e)
}
}, {

key: "rectifyRoomsCount",
value: function() {

    var e = 0,
    t = 0,
    n = 0;
    return this.app.floorplan.scene.activeLayer.forEachFloor((function(i) {

        switch (i.roomType) {

            case d.HSCore.Model.RoomTypeEnum.LivingDiningRoom:
            case d.HSCore.Model.RoomTypeEnum.LivingRoom:
            t++;
            break;
            case d.HSCore.Model.RoomTypeEnum.Bedroom:
            case d.HSCore.Model.RoomTypeEnum.MasterBedroom:
            case d.HSCore.Model.RoomTypeEnum.SecondBedroom:
            e++;
            break;
            case d.HSCore.Model.RoomTypeEnum.Bathroom:
            case d.HSCore.Model.RoomTypeEnum.MasterBathroom:
            case d.HSCore.Model.RoomTypeEnum.SecondBathroom:
            return n++
        }
})), {

bedroomNum: e,
livingroomNum: t,
bathroomNum: n
}
}
}], [{

key: "getId",
value: function() {

    return f.OperationId.CreateFloorplan
}
}, {

key: "getType",
value: function() {

    return "Template"
}
}])
}(f.BaseOperation)
}

/**
 * Module: OpViewControl
 * Original ID: 11504
 * Exports: OpViewControl
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpViewControl = void 0;
var o = i(n(420799)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(690294)),
u = n(75631),
d = n(901869);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
var f = {

    "2D": HSApp.View.ViewModeEnum.Plane,
    "3D": HSApp.View.ViewModeEnum.OrbitView,
    Roam: HSApp.View.ViewModeEnum.FirstPerson,
    Ceiling: HSApp.View.ViewModeEnum.RCP,
    Others: "Others"
};
t.OpViewControl = function(e) {

    function t() {

        return (0, a.default)(this, t),
        p(this, t)
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function(e) {

            var n, i, o = e.params;
            if ("Others"  ! ==   o.subType)
            if (e.isFuncDone = !0, null  ! ==   (n = this.app.pluginManager.getPlugin("hsw.plugin.renderImageBrowserPlugin.Plugin"))  &&  void 0  ! ==   n  &&  null  ! ==   (i = n.getIsInImageBrowserEnv)  &&  void 0  ! ==   i  &&  i.call(n)) this.onFinish("success", ResourceManager.getString("homegpt_switch_perspective_env_tip"), e);
            else if (this.app.activeEnvironmentId   == =  HSFPConstants.Environment.Render  &&  ["Ceiling"].includes(o.subType)) this.onFinish("success", ResourceManager.getString("homegpt_switch_perspective_upspport_tip"), e);
            else if (1  ==  o.isSelected  ||  !o.roomId  &&  !o.roomType  ||  0  !=  (0, d.getRoomsByIdOrType)(o.roomId, o.roomType).length) {

                this.app.switchPrimaryViewMode(f[o.subType]);
                var a = t.getRecommendedOperationTypes(t.getId());
                if (e.recommendedOperationTypes = a, 1   == =  o.isSelected) {

                    if (o.inputRoomId)(0, d.cameraMoveToRoom)(o.inputRoomId);
                    else if (o.selectedId) {

                        var r = this.app.floorplan.active_camera,
                        s = this.app.cmdManager.createCommand(HSFPConstants.CommandType.MoveCamera3D, [r]);
                        this.app.cmdManager.execute(s), this.app.cmdManager.receive("fitCameraToEntity"), this.app.cmdManager.complete(s)
                    }
                this.onFinish("success", e.reply  ||  ResourceManager.getString("homegpt_switch_perspective_default_reply"), e)
            } else if (o.roomId  ||  o.roomType) {

            var l = (0, d.getRoomsByIdOrType)(o.roomId, o.roomType);
            l.length > 1 ? this.showSameRoomTypeSelect(l, e) : (l.length  &&  (0, d.cameraMoveToRoom)(l[0].id), this.onFinish("success", e.reply  ||  ResourceManager.getString("homegpt_switch_perspective_default_reply"), e))
        } else this.onFinish("success", e.reply  ||  ResourceManager.getString("homegpt_switch_perspective_default_reply"), e)
} else this.onFinish("fail", ResourceManager.getString("homegpt_switch_perspective_empty_rooms"), e);
else this.onFinish("success", e.reply, e)
}
}, {

key: "showSameRoomTypeSelect",
value: function(e, t) {

    var n, i = this,
    a = [{

            index: 1,
            label: ResourceManager.getString("homegpt_layout_room_confirm")
        }, {

        index: 0,
        label: ResourceManager.getString("homegpt_render_cam_point_cancel_tip")
    }],
r = e.map((function(e) {

    return {

        label: (null  ==  e ? void 0 : e.roomTypeDisplayName)  ||  ResourceManager.getString("model_roomtype_".concat(null  ==  e ? void 0 : e.roomType.replace(/\s/g, ""))),
        value: null  ==  e ? void 0 : e.id,
        room: e
    }
})),
s = [];
(n = s).push.apply(n, (0, o.default)(e.filter((function(e) {

    return e.id   == =  r[0].value
})))), (0, d.selectedTargetRoom)(r[0].room);
var l = {

    type: "radio",
    options: r,
    value: r[0].value,
    onChange: function(t) {

        var n = e.filter((function(e) {

            return t   == =  e.id
        }));
    (0, d.selectedTargetRoom)(n[0]), s = n
}
};
this.onQuerySelection(ResourceManager.getString("homegpt_switch_perspective_mutiple_room_type_tip"), a, (function(e) {

    var n;
    1  ==  e ? s.length > 0 ? (i.app.switchPrimaryViewMode(f[null  ==  t  ||  null   == =  (n = t.params)  ||  void 0   == =  n ? void 0 : n.subType]), (0, d.cameraMoveToRoom)(s[0].id), i.onFinish("success", t.reply  ||  ResourceManager.getString("homegpt_switch_perspective_default_reply"), t)) : i.onFinish("success", ResourceManager.getString("homegpt_layout_mutiple_room_type_not_choose"), t) : 0  !=  e  &&  -1  !=  e  ||  i.onFinish("success", ResourceManager.getString("homegpt_layout_mutiple_room_type_cancel_choose"), t)
}), l)
}
}], [{

key: "getId",
value: function() {

    return u.OperationId.ViewControl
}
}])
}(u.BaseOperation)
}

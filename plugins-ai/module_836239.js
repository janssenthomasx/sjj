/**
 * Module: module_836239
 * Original ID: 836239
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = u(this, t, [e, n])).entity = e,
        a.app = n.application,
        a.cmdMgr = a.app.cmdManager,
        a.signalHook = new HSCore.Util.SignalHook(a),
        a.signalHook.listen(a.cmdMgr.signalCommandStarted, a._onCommandRunning).listen(a.cmdMgr.signalCommandResumed, a._onCommandRunning),
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "ondragstart",
        value: function(e) {

            var t;
            return (t = this.entity  &&  this.entity instanceof HSCore.Model.CustomizedPMInstanceModel ? this.cmdMgr.createCommand(HSFPConstants.CommandType.RotateCustomizedPMInstanceModel, [this.entity, "xy"]) : this.entity  &&  this.entity instanceof HSCore.Model.NCustomizedStructure ? this.cmdMgr.createCommand(HSFPConstants.CommandType.RotateStructure, [this.entity, "xy"]) : this.entity  &&  this.entity instanceof HSCore.Model.NCustomizedBeam ? this.cmdMgr.createCommand(HSFPConstants.CommandType.RotateBeam, [this.entity, "xy"]) : this.entity  &&  this.entity instanceof HSCore.Model.Hole ? this.cmdMgr.createCommand(HSFPConstants.CommandType.RotateHole, [this.entity, "xy"]) : this.cmdMgr.createCommand(HSFPConstants.CommandType.RotateContent, [this.entity, "xy"])).showGizmo = !1, this.cmdMgr.execute(t), !0
        }
}, {

key: "ondragmove",
value: function(e) {

    var t = this.cmdMgr.current;
    return !(!t  ||  t.type  ! ==   HSFPConstants.CommandType.RotateContent  &&  t.type  ! ==   HSFPConstants.CommandType.RotateCustomizedPMInstanceModel  &&  t.type  ! ==   HSFPConstants.CommandType.RotateStructure  &&  t.type  ! ==   HSFPConstants.CommandType.RotateBeam  &&  t.type  ! ==   HSFPConstants.CommandType.RotateHole)  &&  this.cmdMgr.receive("dragmove", e)
}
}, {

key: "ondragend",
value: function() {

    var e = this.cmdMgr.current;
    return e  &&  e.type   == =  HSFPConstants.CommandType.RotateContent ? this.cmdMgr.receive("dragend") : !(!e  ||  e.type  ! ==   HSFPConstants.CommandType.RotateCustomizedPMInstanceModel  &&  e.type  ! ==   HSFPConstants.CommandType.RotateStructure  &&  e.type  ! ==   HSFPConstants.CommandType.RotateBeam  &&  e.type  ! ==   HSFPConstants.CommandType.RotateHole)  &&  (this.cmdMgr.complete(), !0)
}
}, {

key: "_onCommandRunning",
value: function(e) {

    var t = e.data.cmd;
    if (!t  ||  t.type   == =  HSFPConstants.CommandType.RotateContent  ||  t.type   == =  HSFPConstants.CommandType.RotateCustomizedPMInstanceModel  ||  t.type   == =  HSFPConstants.CommandType.RotateStructure  ||  t.type   == =  HSFPConstants.CommandType.RotateBeam  ||  t.type   == =  HSFPConstants.CommandType.RotateHole) {

        var n = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu);
        n  &&  n.hideLeftMenu()
    }
}
}, {

key: "destroy",
value: function(e) {

    var n, a, o, i, r;
    (n = t, a = "destroy", o = this, i = 3, r = (0, s.default)((0, l.default)(1 & i ? n.prototype : n), a, o), 2 & i  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(o, e)
    } : r)([e]), this.signalHook.dispose(), this.signalHook = void 0
}
}])
}(HSApp.View.Base.DisplayController)
}

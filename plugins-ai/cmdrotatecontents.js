/**
 * Module: CmdRotateContents
 * Original ID: 24644
 * Exports: CmdRotateContents
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdRotateContents = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
u = n(635589),
p = n(518193);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}

function f(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.CmdRotateContents = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t)).group = void 0,
        a.contents = void 0,
        a.plane = void 0,
        a._originData = void 0,
        a.contents = e,
        a.plane = n,
        a._originData = {
        },
    a
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this,
            t = p.HSApp.Selection.Manager;
            this.contents.forEach((function(n) {

                e._originData[n.id] = {

                    x: n.x,
                    y: n.y,
                    z: n.z,
                    XRotation: n.XRotation,
                    YRotation: n.YRotation,
                    rotation: n.ZRotation
                }, t.hasSelected(n)  ||  t.select(n)
        })), this._createGroup()
}
}, {

key: "_createGroup",
value: function() {

    var e = this,
    t = this.contents  ||  p.HSApp.App.getApp().selectionManager.selected(!0),
    n = {

        id: "none",
        contentType: u.HSCore.Util.Content.getGroupContentType(t),
        XLength: 1,
        YLength: 1,
        ZLength: 1
    };
this.group = u.HSCore.Model.Group.create(n), this.contents.forEach((function(t) {

    t.group  ||  e.group.addItem(t)
}))
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "drag_move":
        var a = n.value;
        if (isNaN(a)) break;
        "xy"   == =  this.plane ? this.group.ZRotation = a : "xz"   == =  this.plane ? this.group.XRotation = a : "yz"   == =  this.plane  &&  (this.group.YRotation = a);
        break;
        case "drag_end":
        this._dealRotateRequest(), this.mgr.complete(this);
        break;
        case "reset":
        this._dealRotateRequest()
    }
return f(t, "onReceive", this, 3)([e, n])
}
}, {

key: "_dealRotateRequest",
value: function() {

    var e = this,
    t = this.context.transManager,
    n = [];
    this.contents.forEach((function(a) {

        var o = e._originData[a.id],
        i = {

            x: a.x,
            y: a.y,
            z: a.z,
            XRotation: a.XRotation,
            YRotation: a.YRotation,
            rotation: a.ZRotation
        },
    r = t.createRequest(HSFPConstants.RequestType.MoveContentRequest, [a, o, i, !0]);
    n.push(r)
}));
var a = t.createRequest(HSConstants.RequestType.Composite, [n]);
t.commit(a)
}
}, {

key: "onCleanup",
value: function() {

    this._removeGroup(), f(t, "onCleanup", this, 3)([])
}
}, {

key: "_removeGroup",
value: function() {

    var e = this.group;
    if (e) {

        var t = p.HSApp.Selection.Manager,
        n = !1;
        t.hasSelected(e)  &&  (n = !0, t.unselect(e)), e.members.slice(0).forEach((function(a) {

            e.removeItem(a), n  &&  t.select(a)
        })), e.assignTo(null)
}
}
}, {

key: "getDescription",
value: function() {

    return "旋转多选模型"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(p.HSApp.Cmd.Command)
}

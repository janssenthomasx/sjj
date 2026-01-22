/**
 * Module: CmdCopyCustomizedPMInstance
 * Original ID: 573948
 * Exports: CmdCopyCustomizedPMInstance
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdCopyCustomizedPMInstance = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
d = a(n(713688)),
u = a(n(690294));

function p(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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
var f = "leftmenu";
t.CmdCopyCustomizedPMInstance = function(e) {

    function t(e, n, a) {

        var o;
        return (0, r.default)(this, t),
        (o = p(this, t))._getLastMousePosition = function() {

            var e = o._userInputPlugin.getMousePosition();
            return o._app.activeView.pick(e)
        },
    o._app = HSApp.App.getApp(),
    o._session,
    o._entities = e,
    o._createType = n,
    o._userInputPlugin = a,
    o._pasted = !1,
    o._previewEntities = [],
    o._originMousePos = {

        x: 0,
        y: 0,
        z: 0
    },
o
}
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "onExecute",
        value: function() {

            this._createType   == =  f  &&  this._onPaste()
        }
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "mousemove":
        this._onMove(n);
        break;
        case "click":
        this._pasted  &&  this._onComplete();
        break;
        case "paste":
        this._app.selectionManager.unselectAll(), this._onPaste();
        break;
        case "keydown":
        if (n  &&  n.keyCode  &&  (27   == =  n.keyCode  &&  this._onCancel(), 46   == =  n.keyCode  ||  8   == =  n.keyCode)) return this._onCancel(), !0
    }
return !!(a = t, o = "onReceive", i = this, r = 3, l = (0, d.default)((0, c.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof l ? function(e) {

    return l.apply(i, e)
} : l)([e, n]);
var a, o, i, r, l
}
}, {

key: "_onPaste",
value: function() {

    var e = this,
    t = this.context.transManager;
    this._session = t.startSession(), this._entities.forEach((function(t) {

        e._originMousePos.x  +=  t.x, e._originMousePos.y  +=  t.y, e._originMousePos.z  +=  t.z
    })), this._originMousePos.x  /=  this._entities.length, this._originMousePos.y  /=  this._entities.length, this._originMousePos.z  /=  this._entities.length, this._makePreview(), this._pasted = !0
}
}, {

key: "_onMove",
value: function(e) {

    if (this._previewEntities.length) {

        var t = {
        };
    this._preMousePos ? e.position  &&  (t = {

        x: e.position[0],
        y: e.position[1],
        z: e.position.length > 2 ? e.position[2] : void 0
    }) : (t = this._getLastMousePosition(), this._preMousePos = this._originMousePos), t.x = void 0  ! ==   t.x ? t.x : this._preMousePos.x, t.y = void 0  ! ==   t.y ? t.y : this._preMousePos.y, t.z = void 0  ! ==   t.z ? t.z : this._preMousePos.z;
var n = t.x - this._preMousePos.x,
a = t.y - this._preMousePos.y,
o = t.z - this._preMousePos.z;
this._preMousePos = t, this._previewEntities.map((function(e) {

    e.x = e.x + n, e.y = e.y + a, e.z = e.z + o
}))
}
}
}, {

key: "_onCancel",
value: function() {

    HSApp.Selection.Manager.unselectAll(), this._clearPreview(), this._session  &&  this._session.end(), this.context.app.cmdManager.cancel(this)
}
}, {

key: "_onComplete",
value: (n = (0, i.default)(o.default.mark((function e() {

    var t, n, a;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            this._clearPreview(), t = {

                x: this._preMousePos.x - this._originMousePos.x,
                y: this._preMousePos.y - this._originMousePos.y,
                z: this._preMousePos.z - this._originMousePos.z
            }, n = this.context.transManager, a = n.createRequest(HSFPConstants.RequestType.CopyCustomizedPMInstanceModel, [this._entities, t]), n.commit(a), this.mgr.complete(this), this._session  &&  this._session.commit();
        case 1:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "_makePreview",
value: function() {

    this._previewEntities = this._entities.map((function(e) {

        var t = e.getUniqueParent(),
        n = HSApp.Util.CustomizedPMModel.createCustomizedPMInstanceModel(e.dump()[0]);
        return HSApp.Util.CustomizedPMModel.addCustomizedPMInstance({

            insModel: n,
            rootModel: t
        }), n
}));
var e = HSApp.Selection.Manager;
e.unselectAll(), this._previewEntities.forEach((function(t) {

    e.select(t)
}))
}
}, {

key: "_clearPreview",
value: function() {

    this._previewEntities.map((function(e) {

        e.getUniqueParent().removeChild(e)
    }))
}
}, {

key: "getDescription",
value: function() {

    return "复制自由造型"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}]);
var n
}(HSApp.Cmd.Command)
}

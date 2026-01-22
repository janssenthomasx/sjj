/**
 * Module: module_813776
 * Original ID: 813776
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
s = a(n(690294)),
c = n(635589),
u = n(203706),
p = n(704124);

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
t.default = function(e) {

    function t(e, n, a, i) {

        var r;
        return (0, o.default)(this, t),
        (r = d(this, t))._contents = e,
        r._targetSize = n,
        r._requestCreator = a,
        r.output = r._contents,
        r.isMergePervious = !1  ! ==   i,
        r._resizeType = null,
        r._getBeginSize(e),
        r
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_getBeginSize",
        value: function(e) {

            var t = this;
            this.beginSizes = new Map, e.forEach((function(e) {

                if (e instanceof c.HSCore.Model.Content) {

                    var n = {

                        x: e.XSize,
                        y: e.YSize,
                        z: e.ZSize,
                        xposition: e.x,
                        yposition: e.y,
                        zposition: e.z
                    };
                t.beginSizes.set(e.id, n)
            }
    }))
}
}, {

key: "_doResize",
value: function(e) {

    var t = this;
    if (e  &&  null  !=  this._targetSize) {

        var n = this._contents;
        n  &&  n.forEach((function(n) {

            n instanceof c.HSCore.Model.CustomizedModel  &&  n.dirtyGeometry(), n instanceof c.HSCore.Model.SoftCloth  &&  (n.resizeRestoreSimulatedSoftCloth(), n.dirtyGeometry());
            var a = t._requestCreator(n),
            o = (0, p.getTargetSize)(n, t._targetSize),
            i = {

                x: 0,
                y: 0,
                z: 0
            };
        n instanceof c.HSCore.Model.CustomizedPMInstanceModel  ||  (i = (0, p.calculateOffsetToKeepSnap)(n, o));
        var r = e.createRequest(a, [n, o, i]);
        e.commit(r, t.isMergePervious), n instanceof c.HSCore.Model.Opening  &&  n.refreshBothWallFaceGeometry()
    }))
}
}
}, {

key: "onExecute",
value: function() {

    var e = this.context.transManager;
    this._session = e.startSession({

        undoRedo: !1
    }), null  ==  this._targetSize ? this._contents.forEach((function(t) {

    if (t.isSimulated) {

        var n = e.createRequest(HSFPConstants.RequestType.RestoreSoftCloth, [t]);
        e.commit(n)
    }
})) : this._doResize(e)
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "onCleanup",
value: function() {

    this._session  &&  this._session.abort(), this._session = void 0, this._contents = void 0, this._targetSize = void 0, this._requestCreator = void 0
}
}, {

key: "onComplete",
value: function() {

    this._session  &&  this._session.commit(), this._contents.forEach((function(e) {

        (e instanceof c.HSCore.Model.NCustomizedStructure  ||  e instanceof c.HSCore.Model.NCustomizedBeam)  &&  e.rebuild()
    }))
}
}, {

key: "onReceive",
value: function(e, t) {

    var n = t ? t.value : void 0,
    a = t ? t.type : void 0;
    switch (e) {

        case "sliderdragmove":
        if (null  ==  n  ||  null  ==  a) return;
        this._targetSize  ||  (this._targetSize = {
        }), this._targetSize[a] = n, this._resizeType = a;
    var o = this.context.transManager;
    this._doResize(o);
    break;
    case "sliderdragend":
    this.resizeParametricModel(t), this._session.commit(), this.mgr.complete(this)
}
}
}, {

key: "getDescription",
value: function() {

    var e = "尺寸";
    switch (this._resizeType) {

        case "x":
        e = "长度";
        break;
        case "y":
        e = "宽度";
        break;
        case "z":
        e = "高度"
    }
return "编辑模型" + e
}
}, {

key: "resizeParametricModel",
value: function(e) {

    var t = this,
    n = this._contents;
    if (n) {

        var a = this.context.transManager;
        n.forEach((function(n) {

            if (n instanceof c.HSCore.Model.NCustomizedParametricModel) {

                var o = t.beginSizes.get(n.id),
                i = a.createRequest(HSFPConstants.RequestType.ResizeNCustomizedParametricModel, [n, {

                        x: o.x,
                        y: o.y,
                        z: o.z
                    }]);
            if (n instanceof c.HSCore.Model.NCustomizedParametricStairs  &&  (i = a.createRequest(HSFPConstants.RequestType.ResizeNCustomizedParametricStairs, [n, {

                    x: o.xposition,
                    y: o.yposition,
                    z: o.zposition
                }, e])), n instanceof c.HSCore.Model.NCPBackgroundWallBase) {

            var r = u.ClipTaskIntergration.getInstance();
            r.listenClipTaskSignal(), r.runClipTaskDefer((function() {

                return a.commit(i, !0)
            }), r.isNeedShowUI(n))
    } else a.commit(i, !0)
}
}))
}
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}

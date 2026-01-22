/**
 * Module: ApplyGeometryMaterialToOpeningRequest
 * Original ID: 654246
 * Exports: ApplyGeometryMaterialToOpeningRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.ApplyGeometryMaterialToOpeningRequest = void 0;
var o = a(n(416996)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(713688)),
u = a(n(690294));

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}

function g(e, t, n, a) {

    var o = (0, c.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.ApplyGeometryMaterialToOpeningRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, i.default)(this, t),
        (a = p(this, t)).templateEntity = e,
        a.entities = n,
        a
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this,
            n = this.templateEntity,
            a = n.metadata,
            i = n.getMaterialList();
            this.entities.forEach((function(r) {

                e.append(e.mgr.createRequest(HSFPConstants.RequestType.ReplaceProduct, [r, a, {

                        isSmartReplace: !0
                    }]));
            var l = g(t, "onCommit", e, 3)([]);
            if (l.swing = r.swing, l.anchor = r.anchor, l.anchorAxis = r.anchorAxis, l.angle = r.angle, l.isOpened = r.isOpened, l.indent = n.indent, i  &&  i.forEach((function(e) {

                var t = (0, o.default)(e, 2),
                n = t[0],
                a = t[1];
                l.setMaterial(n, a)
            })), n.getPocket()) {

            var s = e.mgr.createRequest(HSFPConstants.RequestType.ApplyGeometryMaterialToPocket, [n, [l]]);
            e.append(s), g(t, "onCommit", e, 3)([])
        }
    if (n instanceof HSCore.Model.Window  &&  n.getWindowSill()) {

        var c = e.mgr.createRequest(HSFPConstants.RequestType.ApplyGeometryMaterialToSill, [n, [l]]);
        e.append(c), g(t, "onCommit", e, 3)([])
    }
}))
}
}])
}(HSCore.Transaction.Common.CompositeRequest),
t.default = function(e) {

    function t(e) {

        var n;
        return (0, i.default)(this, t),
        (n = p(this, t)).entity = e,
        n
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function(e) {

            var t = this.entity;
            if (e  &&  Array.isArray(e)  &&  e.length) {

                var n = this.context.transManager,
                a = n.createRequest(HSFPConstants.RequestType.ApplyGeometryMaterialToOpening, [t, e]);
                n.commit(a)
            }
        this.showLiveHint(), this.mgr.complete(this)
    }
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "showLiveHint",
value: function() {

    var e;
    switch (this.entity.Class) {

        case HSConstants.ModelClass.NgDoor:
        e = "plugin_contentstyler_door_pocket_applied";
        break;
        case HSConstants.ModelClass.NgWindow:
        e = "plugin_contentstyler_window_pocket_applied";
        break;
        case HSConstants.ModelClass.NgHole:
        e = "plugin_contentstyler_hole_pocket_applied"
    }
e  &&  LiveHint.show(ResourceManager.getString(e), 8e3, void 0, {

    canclose: !0
})
}
}])
}(HSApp.Cmd.Command)
}

/**
 * Module: module_256920
 * Original ID: 256920
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(635589);

function u(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return d(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var o = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return o  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[o++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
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

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function d(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}

function p(e, t, n) {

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

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = p(this, t))._selectionMgr = HSApp.Selection.Manager,
        e
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function(e, t, n) {

            if (HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.MixPaint) {

                var o = HSApp.PaintPluginHelper.Kernel.MixPaintPluginHandler;
                if (o  &&  "free"   == =  o.environment.paintMode.current) return void this.mgr.complete()
            }
        var a = !0   == =  t,
        i = this._selectionMgr,
        r = i.getCurrentFilter();
        if (r  &&  !((e = r.filter(e, n)) instanceof c.HSCore.Model.Face)) {

            var l = c.HSCore.Util.Content.getRootContent(e);
            if (l instanceof c.HSCore.Model.ParametricOpening  &&  (e = l), (e instanceof c.HSCore.Model.ParametricContentSubpart  ||  e instanceof c.HSCore.Model.ParametricModelContent  ||  e instanceof c.HSCore.Model.ParametricModelArray)  &&  (e = HSApp.View.Util.getParentByEntityType(e, [HSConstants.ModelClass.NCPBackgroundWallUnit, HSConstants.ModelClass.NCustomizedParametricBackgroundWall, HSConstants.ModelClass.ParametricCurtain, HSConstants.ModelClass.ParametricBathroomCabinet])), e instanceof c.HSCore.Model.NCustomizedModelMolding  ||  e instanceof c.HSCore.Model.NCustomizedModelLightSlot  ||  e instanceof c.HSCore.Model.NCustomizedModelLightBand) {

                var s = e.getUniqueParent();
                s  &&  s instanceof c.HSCore.Model.NCPBackgroundWallBase  &&  (e = HSApp.View.Util.getParentByEntityType(e, HSConstants.ModelClass.NCPBackgroundWallUnit)  ||  HSApp.View.Util.getParentByEntityType(e, HSConstants.ModelClass.NCustomizedParametricBackgroundWall))
            }
        e instanceof c.HSCore.Model.NCustomizedModelMolding  &&  e.contentType.isTypeOf("necking outline")  &&  (e = e.getUniqueParent())
    }
var d = i.selected();
if (e instanceof c.HSCore.Model.Face) {

    var p = e.getMaster();
    p  &&  i.hasSelected(p)  &&  i.unselect(p)
}
if (!e  ||  !e.canSelect()) {

    !a  &&  i.unselectAll(), this.mgr.complete();
    var g, m = u(d);
    try {

        for (m.s(); !(g = m.n()).done;) {

            var h = g.value;
            h  &&  h instanceof c.HSCore.Model.NCustomizedStructure  &&  h.dirtyPosition(), h  &&  h instanceof c.HSCore.Model.NCustomizedBeam  &&  h.dirtyPosition()
        }
} catch (e) {

m.e(e)
} finally {

m.f()
}
return !1
}
var f = i.hasSelected(e),
v = i.selected();
a ? e  &&  f ? i.unselect(e) : e  &&  e instanceof c.HSCore.Model.NCustomizedStructure  ||  e  &&  e instanceof c.HSCore.Model.NCustomizedBeam  ||  e  &&  (e instanceof c.HSCore.Model.NCPBackgroundWallUnit  ||  e instanceof c.HSCore.Model.NCustomizedParametricBackgroundWall) ? (i.unselectAll(), i.select(e, n)) : e  &&  (HSApp.Util.Selection.canMultiSelect(e)  ||  i.unselectAll(), i.select(e, n)) : (i.unselectAll(), e  &&  (v.length > 0  &&  f ? v.forEach((function(e) {

    i.select(e, n)
}), this) : e.ignoreSel  ||  i.select(e, n))), e  &&  e instanceof c.HSCore.Model.NCustomizedStructure  &&  e.dirtyPosition(), e  &&  e instanceof c.HSCore.Model.NCustomizedBeam  &&  e.dirtyPosition();
var y, b = u(d);
try {

    for (b.s(); !(y = b.n()).done;) {

        var _ = y.value;
        _  &&  _ instanceof c.HSCore.Model.NCustomizedStructure  &&  _.dirtyPosition(), _  &&  _ instanceof c.HSCore.Model.NCustomizedBeam  &&  _.dirtyPosition()
    }
} catch (e) {

b.e(e)
} finally {

b.f()
}
this.mgr.complete()
}
}, {

key: "onCleanup",
value: function() {
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "选择操作"
}
}])
}(HSApp.Cmd.Command)
}

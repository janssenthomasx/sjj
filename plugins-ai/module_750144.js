/**
 * Module: module_750144
 * Original ID: 750144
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
c = a(n(690294)),
u = a(n(698040));

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e, n, a, i, r, l, s, c) {

        var u;
        return (0, o.default)(this, t),
        (u = p(this, t, [e, n, a, i, r, l, s, c]))._packageMeta = e,
        u._packageSchema = JSON.parse(JSON.stringify(e.userFreeData)),
        u.packagePipeline = HSCore.Model.PAssemblyProcessor.getPrevProcessors(),
        u.metaBuilder = HSCore.Model.PAssemblyProcessor.getMetaBuilders(),
        u.pAssemblyProcessors = HSCore.Model.PAssemblyProcessor.getPostProcessors(),
        u
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this;
            this._meta = this._package2PAssembly();
            var n = g(t, "onCommit", this, 3)([]);
            return this.pAssemblyProcessors.forEach((function(t) {

                try {

                    t(n, e._packageMeta, e._schema)
                } catch (e) {

                console.error("".concat(t.name, " error: ").concat(e));
                var a = "[Plugin Conentedit]: oncommit error";
                HSApp.App.getApp().errorLogger.push(a, {

                    errorStack: new Error(a),
                    description: a,
                    errorInfo: {

                        info: e,
                        path: {

                            file: "homestyler-tools-web/web/plugin/contentedit/request/addpassemblypackagerequest.js",
                            functionName: "onCommit()"
                        }
                }
        })
}
})), this._spec = HSCore.Util.Content.getPAssemblySpec(n), this._spec.host = this._host, this._spec.parent = HSApp.App.getApp().floorplan.scene.activeLayer, n.compute(), n
}
}, {

key: "onUndo",
value: function() {

    g(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    g(t, "onRedo", this, 3)([])
}
}, {

key: "_package2PAssembly",
value: function() {

    var e = this,
    t = {
    };
if (this._packageSchema.assemblies  &&  this._packageSchema.assemblies.length > 0) {

    var n = this._packageSchema.assemblies[0]  &&  "bodyAssembly"   == =  this._packageSchema.assemblies[0].localId ? this._packageSchema.assemblies[0] : null,
    a = this._packageSchema.assemblies[1]  &&  "doorAssembly"   == =  this._packageSchema.assemblies[1].localId ? this._packageSchema.assemblies[1] : null;
    (n  ||  a)  &&  this.packagePipeline.forEach((function(t) {

        return t(e._packageMeta, n, a)
    })), this.metaBuilder.forEach((function(o) {

    t = o(e._packageMeta, n, a)
})), this._schema = n.json
}
return t
}
}])
}(u.default)
}

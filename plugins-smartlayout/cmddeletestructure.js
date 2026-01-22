/**
 * Module: CmdDeleteStructure
 * Original ID: 348642
 * Exports: CmdDeleteStructure
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDeleteStructure = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = n(635589),
d = n(105693);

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
t.CmdDeleteStructure = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = p(this, t)).structure = void 0,
        n.transMgr = void 0,
        n._perfLog = log.logger(d.PerformanceLogCategory.Operation),
        n.structure = e,
        n.transMgr = HSApp.App.getApp().transManager,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "getRelateContents",
        value: function() {

            var e = [],
            t = [];
            return this.structure.forEachContent((function(n) {

                if (n  &&  n.instanceOf(HSConstants.ModelClass.NgContent)) {

                    if (n.instanceOf(HSConstants.ModelClass.NgCornerWindow)) return;
                    n.instanceOf(HSConstants.ModelClass.NgOpening)  ||  n.instanceOf(HSConstants.ModelClass.NgCustomizedModel)  ||  n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)  ||  n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_WallAttached)  ||  n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParametricOpening) ? e.push(n) : t.push(n)
                }
        })), {

        toBeReassign: t,
        toBeRemoved: e
    }
}
}, {

key: "onExecute",
value: function() {

    this._perfLog.time(d.PerformanceOperationTypes.StructureRemoved);
    var e = this.getRelateContents(),
    t = [],
    n = this.transMgr.startSession();
    e.toBeRemoved.forEach((function(e) {

        if (e.instanceOf(HSConstants.ModelClass.NgGroup)) {

            var n = this.transMgr.createRequest(HSFPConstants.RequestType.DeleteAssembly, [e]);
            t.push(n)
        } else {

        var o;
        (e instanceof u.HSCore.Model.Opening  ||  e instanceof u.HSCore.Model.ParametricOpening)  &&  (o = !1);
        var a = this.transMgr.createRequest(HSFPConstants.RequestType.DeleteProduct, [e, o]);
        t.push(a)
    }
}), this);
var o = this.transMgr.createRequest(HSConstants.RequestType.Composite, [t]);
this.transMgr.commit(o);
var a = this.transMgr.createRequest(HSFPConstants.RequestType.DeleteStructure, [this.structure]);
this.transMgr.commit(a), n.commit(), this._onComplete(), this._perfLog.timeEnd(d.PerformanceOperationTypes.StructureRemoved, !0)
}
}, {

key: "onReceive",
value: function(e, n) {

    return !!(o = t, a = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? o.prototype : o), a, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

        return c.apply(i, e)
    } : c)([e, n]);
var o, a, i, r, c
}
}, {

key: "_onComplete",
value: function() {

    this.mgr.complete(this)
}
}])
}(HSApp.Cmd.Command)
}

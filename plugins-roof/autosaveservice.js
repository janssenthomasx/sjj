/**
 * Module: AutoSaveService
 * Original ID: 810565
 * Exports: AutoSaveService
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AutoSaveService = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944)),
l = a(n(126007)),
u = a(n(474653)),
c = a(n(713688)),
d = a(n(690294)),
p = n(675047),
f = n(90850),
g = n(601801),
h = n(256765);

function v(e, t, n) {

    return t = (0, u.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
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
t.AutoSaveService = function(e) {

    function t(e) {

        var n;
        return (0, i.default)(this, t),
        (n = v(this, t, [e])).savePostDataStage = void 0,
        n.doSave = void 0,
        n.doSave = !0,
        n.registerService("loadingCheckTask", f.SaveStageEnum.Check, new h.LoadingCheckTask({

            hideLivehint: !0
        })),
    n.registerService("designEditStateTask", f.SaveStageEnum.Check, new h.DesignEditStateTask),
    n.registerService("readonlyModeCheck", f.SaveStageEnum.Check, new h.ReadonlyModeCheckTask({

        hideLivehint: !0
    })),
n.registerService("exportRoominfoTask", f.SaveStageEnum.Subsequent, h.ExportRoominfoTask.getExportRoominfoTask()),
n.savePostDataStage = new g.SaveHasTaskStage({

    saveService: n
}),
n.savePostDataStage.registerTaskService("remotePersister", new h.AutoRemotePersisterTask),
n.savePostDataStage.registerTaskService("localPersister", new h.AutoLocalPersisterTask),
n
}
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "setAttribute",
        value: function(e) {

            void 0  ! ==   e.doSave  &&  (this.doSave = e.doSave)
        }
}, {

key: "save",
value: function(e) {

    return (n = t, a = "save", r = this, o = 3, i = (0, c.default)((0, u.default)(1 & o ? n.prototype : n), a, r), 2 & o  &&  "function"  ==  typeof i ? function(e) {

        return i.apply(r, e)
    } : i)([e]);
var n, a, r, o, i
}
}, {

key: "getData",
value: function(e) {

    return this.app.floorplan.saveToJSON({

        ignoreMixPaintTextureURI: !0
    })
}
}, {

key: "savePostDate",
value: (n = (0, o.default)(r.default.mark((function e(t, n) {

    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (this.doSave) {

                e.next = 1;
                break
            }
        return e.abrupt("return", {

            status: "success"
        });
    case 1:
    return e.abrupt("return", this.savePostDataStage.execute(t, n));
    case 2:
    case "end":
    return e.stop()
}
}), e, this)
}))), function(e, t) {

return n.apply(this, arguments)
})
}]);
var n
}(p.BaseSaveService)
}

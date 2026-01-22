/**
 * Module: SavePostDataStage
 * Original ID: 721705
 * Exports: SavePostDataStage
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SavePostDataStage = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944)),
l = a(n(664072));
t.SavePostDataStage = function() {

    return (0, s.default)((function e(t) {

        var n = t.app;
        (0, i.default)(this, e), this.app = void 0, this.app = n
    }), [{

        key: "execute",
        value: (e = (0, o.default)(r.default.mark((function e(t, n) {

            var a, o, i, s, u, c, d, p, f, g, h;
            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    if (a = n.data, o = n.ext, a.ext = JSON.stringify(o), l.default.populateSaveDesignData(this.app.floorplan, a, void 0), i = this.app.designMetadata.get("designId"), t.isSaveas) {

                        e.next = 3;
                        break
                    }
                if (!i) {

                    e.next = 2;
                    break
                }
            return e.next = 1, l.default.transformResultData(this.refreshDesignMeta(i, !1));
            case 1:
            s = e.sent;
            case 2:
            s  &&  s.attributes  &&  (u = JSON.parse(s.attributes), (c = a.attributes ? JSON.parse(a.attributes) : {
            }).audit = u.audit, c.submitForKG = u.submitForKG, a.attributes = JSON.stringify(c)), e.next = 4;
        break;
        case 3:
        delete(d = a.attributes ? JSON.parse(a.attributes) : {
        }).audit, delete d.submitForKG, a.attributes = JSON.stringify(d);
    case 4:
    return p = l.default.postSaveDesignRequest(a, t.isSaveas), e.next = 5, l.default.transformResultData(p);
    case 5:
    if (f = e.sent, g = this.app.designMetadata, !f  ||  !f.versionId) {

        e.next = 6;
        break
    }
g.set("designVersion", f.versionId), e.next = 7;
break;
case 6:
if (g.get("designVersion")) {

    e.next = 7;
    break
}
return e.abrupt("return", Promise.reject({

    status: "error",
    info: f
}));
case 7:
return e.next = 8, l.default.transformResultData(this.refreshDesignMeta(f.id));
case 8:
return h = e.sent, e.next = 9, l.default.transformResultData(this.extractDesignExtraInfoToJson(h));
case 9:
return Object.assign(this.app.floorplan.ext, o), h.result = f, e.abrupt("return", {

    status: "success",
    data: h
});
case 10:
case "end":
return e.stop()
}
}), e, this)
}))), function(t, n) {

return e.apply(this, arguments)
})
}, {

key: "extractDesignExtraInfoToJson",
value: function(e) {

    return l.default.extractDesignExtraInfoToJson(e)
}
}, {

key: "refreshDesignMeta",
value: function(e) {

    var t = this,
    n = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return l.default.refreshDesignMeta(this.app, e, n).then((function(e) {

        return l.default.populateRefreshMetaResult(t.app, e), e
    }))
}
}]);
var e
}()
}

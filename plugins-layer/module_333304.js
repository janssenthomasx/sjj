/**
 * Module: module_333304
 * Original ID: 333304
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(858122),
a = [n(635589).HSConstants.RequestType.Composite];
t.default = [{

        getListenSignal: function(e) {

            return e.transManager.signalCreated
        },
    listen: function(e) {

        var t = e.data;
        if (t.request) {

            var n = t.request,
            r = n.type;
            if (a.includes(r)) return;
            if (!HSApp.App.getApp().cmdManager.current) {

                var o = n.isInteractive(),
                s = {

                    description: n.getDescription()  ||  "需要添加操作描述",
                    group: n.getCategory()
                };
            if (o) return s.description = "".concat(s.description, "开始"),
            [(0, i.createLogData)(r, s, !1, "start")]
        }
}
}
},
{

    getListenSignal: function(e) {

        return e.transManager.signalCommitted
    },
listen: function(e) {

    var t = e.data;
    if (t.request) {

        var n = t.request,
        r = n.type;
        if (a.includes(r)) return;
        if (!HSApp.App.getApp().cmdManager.current) {

            var o = n.isInteractive(),
            s = n.getDescription(),
            l = n.getCurrentParams  &&  n.getCurrentParams(),
            u = {

                activeSection: "",
                activeSectionName: "",
                clicksRatio: {
                }
        };
    if (l) {

        Object.assign({
        }, l);
    var c = l.activeSection,
    d = l.activeSectionName,
    p = l.clicksRatio;
    c  &&  d  &&  p  &&  Object.assign(u, {

        activeSection: c,
        activeSectionName: d,
        clicksRatio: p
    })
}
var f = {

    description: s  ||  "需要添加操作描述",
    group: n.getCategory()
};
return u.activeSection  &&  Object.assign(f, u),
o ? (f.description = "".concat(f.description, "结束"), [(0, i.createLogData)(r, f, !1, "end")]) : [(0, i.createLogData)(r, f, !1)]
}
}
}
}]
}

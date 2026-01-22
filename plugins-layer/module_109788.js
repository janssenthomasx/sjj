/**
 * Module: module_109788
 * Original ID: 109788
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(858122),
a = n(508165),
r = n(953541);
t.default = [{

        getListenSignal: function(e) {

            return e.cmdManager.signalCommandCreated
        },
    listen: function(e) {

        if (e.data.cmd) {

            var t = e.data.cmd,
            n = t.type,
            o = t.isInteractive(),
            s = t.getDescription(),
            l = t.getCategory(),
            u = t.getCurrentParams(),
            c = r.commandName.duration;
            if (!r.commandName.excludes.includes(n)  &&  (o  ||  c[n])) {

                var d = {

                    selectionInfo: (0, a.dumpSelectionInfo)()
                };
            u  &&  (d = Object.assign(d, u));
            var p = s  ||  c[n],
            f = {

                description: p ? "".concat(p, "开始") : "需要添加操作描述",
                argInfo: d,
                group: l  ||  (0, a.operationClassify)(n)
            },
        h = HSApp.Util.LoggerUtil.getSelectedEntitiesType();
        return h  &&  Object.assign(f, {

            type: h
        }),
    [(0, i.createLogData)(n, f, !1, "start")]
}
}
}
},
{

    getListenSignal: function(e) {

        return e.cmdManager.signalCommandTerminated
    },
listen: function(e) {

    var t = e.data.cmd,
    n = t.type,
    o = r.commandName.excludes;
    if (t  &&  !o.includes(n)) {

        var s = t.isInteractive(),
        l = t.getDescription(),
        u = t.getCategory(),
        c = t.getCurrentParams(),
        d = {

            selectionInfo: (0, a.dumpSelectionInfo)()
        },
    p = {

        activeSection: "",
        activeSectionName: "",
        clicksRatio: {
        }
};
if (c) {

    d = Object.assign(d, c);
    var f = c.activeSection,
    h = c.activeSectionName,
    g = c.clicksRatio;
    f  &&  h  &&  g  &&  Object.assign(p, {

        activeSection: f,
        activeSectionName: h,
        clicksRatio: g
    })
}
var y = HSApp.Util.LoggerUtil.getSelectedEntitiesType(),
v = r.commandName.duration,
m = r.commandName.trigger,
S = {

    description: l ? "".concat(l) : v[n]  ||  m[n]  ||  "需要添加操作描述",
    argInfo: d,
    group: u  ||  (0, a.operationClassify)(n)
};
if (y  &&  Object.assign(S, {

    type: y
}), p.activeSection  &&  Object.assign(S, p), s  ||  v[n]) {

S.description = "".concat(S.description, "结束");
var C = (0, a.validOperation)(n);
return void 0  ! ==   C  &&  Object.assign(S, {

    validOperation: C
}),
(0, a.isSingleRoomModeEnd)(n),
[(0, i.createLogData)(n, S, !1, "end")]
}
return [(0, i.createLogData)(n, S, !1)]
}
}
}]
}

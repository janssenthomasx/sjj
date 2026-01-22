/**
 * Module: module_635483
 * Original ID: 635483
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(797560)),
r = n(858122);

function o(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function s(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? o(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : o(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var l = (0, a.default)((0, a.default)((0, a.default)((0, a.default)((0, a.default)((0, a.default)({
}, 87, "相机前进"), 83, "相机后退"), 65, "相机左移"), 68, "相机右移"), 81, "相机上移"), 69, "相机下移"),
u = (0, a.default)((0, a.default)((0, a.default)((0, a.default)({
}, 37, "相机左移"), 38, "相机前进"), 39, "相机右移"), 40, "相机后退"),
c = (0, a.default)((0, a.default)((0, a.default)((0, a.default)((0, a.default)({
}, 49, HSApp.View.ViewModeEnum.Plane), 50, HSApp.View.ViewModeEnum.RCP), 51, HSApp.View.ViewModeEnum.OrbitView), 52, HSApp.View.ViewModeEnum.FirstPerson), 53, HSApp.View.ViewModeEnum.Elevation);
t.default = [{

        getListenSignal: function(e) {

            return e.keyboardManager.signalKeyDown
        },
    listen: function(e) {

        var t = e.data,
        n = t.code,
        i = t.keyCode;
        if (!(t.ctrlKey  ||  t.shiftKey  ||  t.altKey  ||  t.metaKey)) {

            var a = HSApp.App.getApp();
            if (!a.cmdManager.current  ||  a.cmdManager.current.type   == =  HSFPConstants.CommandType.MoveCamera3D) {

                var o = a.userTrackLogger.getLastTrackLog();
                if ((o  &&  o.customizedInfo  ||  {
                }).keyCode  ! ==   i) {

                var d = Object.keys(l),
                p = Object.keys(u),
                f = Object.keys(c);
                if (d.includes(String(i))  ||  p.includes(String(i))  &&  0   == =  a.selectionManager.selected().length) {

                    if (d.includes(String(i))  &&  a.is2DViewActive()) return;
                    var h = s(s({
                    }, l), u)[i],
                g = "使用".concat(n, "快捷键操作-").concat(h);
                return [(0, r.createLogData)("hotkey.Command", {

                        description: g,
                        shortCutName: n,
                        keyCode: i,
                        activeSection: HSApp.Util.EventGroupEnum.Hotkey,
                        clicksRatio: {

                            id: n,
                            name: g
                        }
                })]
    }
if (f.includes(String(i))) {

    var y = c[i],
    v = a.getOldViewMode;
    if (y  ! ==   v) {

        var m = "主视图操作: ".concat(HSFPConstants.viewNames[v], "视图切换到").concat(HSFPConstants.viewNames[y], "视图");
        return [(0, r.createLogData)("hotkey.Command", {

                type: "mainView",
                viewMode: y,
                viewModeName: HSFPConstants.viewNames[y],
                description: m,
                group: HSFPConstants.LogGroupTypes.ViewOperation,
                keyCode: i,
                activeSection: HSApp.Util.EventGroupEnum.Hotkey,
                clicksRatio: {

                    id: i,
                    name: m
                }
        }, !1)]
}
}
}
}
}
}
},
{

    getListenSignal: function(e) {

        return e.hotkey.hotkeyHandleSignal
    },
listen: function(e) {

    var t = e.data,
    n = t  &&  t.identifier ? t.identifier : "",
    i = HSApp.App.getApp(),
    a = i.hotkey.getLogGroupByHotkey(n),
    o = a  &&  a.description  ||  "",
    s = i.userTrackLogger.getLastTrackLog(),
    l = s  &&  s.customizedInfo  ||  {
    };
if (l  &&  l.shortCutName  ! ==   n) {

    var u = {

        description: o,
        shortCutName: n
    };
return a  &&  a.group ? Object.assign(u, {

    group: a.group
}) : ["esc",
"meta+z",
"backspace"].includes(n)  &&  l.group  &&  (Object.assign(u, {

group: l.group
}), l.type  &&  Object.assign(u, {

type: l.type
})),
Object.assign(u, {

    activeSection: HSApp.Util.EventGroupEnum.Hotkey,
    clicksRatio: {

        id: u.shortCutName,
        name: u.description
    }
}),
[(0, r.createLogData)("hotkey.Command", u)]
}
}
}]
}

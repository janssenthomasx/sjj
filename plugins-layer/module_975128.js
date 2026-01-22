/**
 * Module: module_975128
 * Original ID: 975128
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
var s = {

    save: "新建设计",
    saveas: "另存为设计",
    update: "更新设计",
    edit: "编辑设计"
};
t.default = [{

        getListenSignal: function(e) {

            return e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).signalSaveStart
        },
    listen: function(e) {

        var t = e.data;
        return [(0, r.createLogData)("save.Design", {

                description: "".concat(s[t.saveType], "开始"),
                group: HSFPConstants.LogGroupTypes.SaveDesign,
                type: t.saveType,
                typeName: s[t.saveType]
            }, !1, "start")]
}
},
{

    getListenSignal: function(e) {

        return e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).signalSaveSucceeded
    },
listen: function(e) {

    var t = e.data;
    return [(0, r.createLogData)("save.Design", {

            description: "".concat(s[t.saveType], "完成"),
            group: HSFPConstants.LogGroupTypes.SaveDesign,
            type: t.saveType,
            typeName: s[t.saveType],
            validOperation: !0
        }, !0, "end")]
}
},
{

    getListenSignal: function(e) {

        return e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).signalSaveFailed
    },
listen: function(e) {

    var t = e.data;
    return [(0, r.createLogData)("save.Design", {

            description: "".concat(s[t.saveType], "完成"),
            saveInfo: t.saveInfo,
            type: t.saveType,
            typeName: s[t.saveType],
            validOperation: !1,
            group: HSFPConstants.LogGroupTypes.SaveDesign
        }, !0, "end")]
}
},
{

    getListenSignal: function(e) {

        return e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).signalSaveProcess
    },
listen: function(e) {

    var t = e.data;
    if (t.needLog) {

        var n = function(e) {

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
}({
}, t);
return [{

        name: "save.Process.Design.".concat(t.process),
        params: {

            saveParams: n,
            description: t.description  ||  t.process,
            type: t.saveType,
            typeName: s[t.saveType],
            group: HSFPConstants.LogGroupTypes.SaveDesign
        },
    enableNotes: !0
}]
}
}
},
{

    getListenSignal: function(e) {

        return e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).signalAutoSaveProcess
    },
listen: function(e) {
}
},
{

    getListenSignal: function(e) {

        return e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).signalAutoSaveChanged
    },
listen: function(e) {

    var t = e.data.autoSaveOn;
    return [{

            name: "save.autoSaveChanged",
            params: {

                description: t ? "开启自动保存" : "关闭自动保存",
                autoSaveOn: t
            },
        enableNotes: !0
    }]
}
}]
}
